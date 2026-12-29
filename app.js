(function () {
  const DECK = window.TAROT_DECK || [];
  const byId = new Map(DECK.map((c) => [c.id, c]));

  const STORAGE_JOURNAL = 'arcana_journal_v1';
  const STORAGE_MASTERY = 'arcana_mastery_v1';

  const SEED = window.TAROT_SEED_SPREADS || [];
  const initialJournal = loadJSON(STORAGE_JOURNAL, null);
  const existingIds = new Set(Array.isArray(initialJournal) ? initialJournal.map((s) => s.id) : []);
  const missingSeeds = SEED.filter((s) => !existingIds.has(s.id));
  const seededJournal = Array.isArray(initialJournal) && initialJournal.length
    ? [...missingSeeds, ...initialJournal]
    : SEED.slice();
  if (!initialJournal || !initialJournal.length || missingSeeds.length) {
    saveJSON(STORAGE_JOURNAL, seededJournal);
  }

  let state = {
    tab: 'library',
    suit: 'all',
    elem: 'all',
    search: '',
    studyFilter: 'all',
    studyAllowRev: true,
    studyCurrent: null,
    studyFlipped: false,
    studyRev: false,
    statsWindow: 'all',
    journal: seededJournal,
    mastery: loadJSON(STORAGE_MASTERY, {}),
    pickedCards: [],
    lastDedupInfo: null,
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  // Navigation
  document.querySelectorAll('#navTabs [data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      document.querySelectorAll('#navTabs [data-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== state.tab; });
      if (state.tab === 'study' && !state.studyCurrent) drawStudyCard();
      if (state.tab === 'stats') renderStats();
      if (state.tab === 'journal') renderJournal();
    });
  });

  // TAB 1: 78-Card Library
  const cardsGrid = document.getElementById('cardsGrid');
  document.querySelectorAll('#suitFilters [data-suit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.suit = btn.dataset.suit;
      document.querySelectorAll('#suitFilters [data-suit]').forEach((b) => b.classList.toggle('active', b === btn));
      renderLibrary();
    });
  });
  document.querySelectorAll('#elemFilters [data-elem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.elem = btn.dataset.elem;
      document.querySelectorAll('#elemFilters [data-elem]').forEach((b) => b.classList.toggle('active', b === btn));
      renderLibrary();
    });
  });
  document.getElementById('cardSearch').addEventListener('input', (e) => {
    state.search = e.target.value.trim().toLowerCase();
    renderLibrary();
  });

  function renderLibrary() {
    const q = state.search;
    const filtered = DECK.filter((c) => {
      if (state.suit !== 'all' && c.suit !== state.suit) return false;
      if (state.elem !== 'all' && c.element !== state.elem) return false;
      if (q) {
        const hay = [c.name, c.zodiac, c.planet, c.hebrew, c.path, c.world, c.element, ...c.keywords].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    cardsGrid.innerHTML = filtered.map((c) => `
      <div class="card-tile" data-cid="${c.id}">
        ${window.renderTarotCardSVG(c, false)}
        <div class="card-tile-name">${esc(c.name)}</div>
        <div class="card-tile-meta">${esc(c.zodiac)} &middot; ${esc(c.element)}</div>
      </div>
    `).join('');
    cardsGrid.querySelectorAll('[data-cid]').forEach((el) => {
      el.addEventListener('click', () => openCardModal(el.dataset.cid));
    });
  }

  // Card Modal
  const modal = document.getElementById('cardModal');
  const modalBody = document.getElementById('cardModalBody');
  let modalRev = false;

  function openCardModal(id, rev = false) {
    const c = byId.get(id);
    if (!c) return;
    modalRev = Boolean(rev);
    renderCardModal(c);
    modal.hidden = false;
  }

  function renderCardModal(c) {
    modalBody.innerHTML = `
      <div class="modal-art">
        ${window.renderTarotCardSVG(c, modalRev)}
        <button type="button" class="btn-mini" id="modalFlipRev">${modalRev ? '↺ REVERSED' : '↻ UPRIGHT'}</button>
      </div>
      <div class="modal-info">
        <div class="modal-head">
          <div>
            <h2>${esc(c.name)}</h2>
            <div class="pill-row">
              <span class="pill">${esc(c.arcana.toUpperCase())}</span>
              <span class="pill">${esc(c.element)}</span>
              <span class="pill">${esc(c.zodiac)}</span>
              <span class="pill">${esc(c.hebrew)}</span>
            </div>
          </div>
          <button type="button" class="btn-mini" id="modalCloseBtn">✕</button>
        </div>
        <div class="detail-block">
          <h3>${modalRev ? 'REVERSED READING' : 'UPRIGHT READING'}</h3>
          <p>${esc(modalRev ? c.reversed : c.upright)}</p>
        </div>
        <div class="detail-block">
          <h3>${modalRev ? 'UPRIGHT' : 'REVERSED'}</h3>
          <p>${esc(modalRev ? c.upright : c.reversed)}</p>
        </div>
        <div class="detail-block">
          <h3>ZODIACAL &amp; PLANETARY</h3>
          <p><b>${esc(c.planet)}</b> &mdash; ${esc(c.astrology)}</p>
        </div>
        <div class="detail-block">
          <h3>CABBALISTIC (${esc(c.path)} &middot; ${esc(c.world)})</h3>
          <p>${esc(c.cabbala)}</p>
        </div>
        <div class="detail-block">
          <h3>ADVICE &amp; SHADOW</h3>
          <p><b>Advice:</b> ${esc(c.advice)}<br><b>Shadow:</b> ${esc(c.shadow)}</p>
        </div>
      </div>
    `;
    document.getElementById('modalCloseBtn').onclick = () => { modal.hidden = true; };
    document.getElementById('modalFlipRev').onclick = () => { modalRev = !modalRev; renderCardModal(c); };
  }

  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; });

  // TAB 2: Study & Flashcards
  const studyStage = document.getElementById('studyStage');
  const studyProgress = document.getElementById('studyProgress');
  document.querySelectorAll('#studyDeckFilter [data-sfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studyFilter = btn.dataset.sfilter;
      document.querySelectorAll('#studyDeckFilter [data-sfilter]').forEach((b) => b.classList.toggle('active', b === btn));
      drawStudyCard();
    });
  });
  document.getElementById('studyAllowRev').addEventListener('change', (e) => { state.studyAllowRev = e.target.checked; });
  document.getElementById('studyDrawBtn').addEventListener('click', drawStudyCard);

  function getStudyPool() {
    return DECK.filter((c) => {
      if (state.studyFilter === 'major') return c.arcana === 'major';
      if (state.studyFilter === 'minor') return c.arcana === 'minor';
      if (state.studyFilter === 'review') return !state.mastery[c.id];
      return true;
    });
  }

  function drawStudyCard() {
    const pool = getStudyPool();
    const list = pool.length ? pool : DECK;
    state.studyCurrent = list[Math.floor(Math.random() * list.length)];
    state.studyFlipped = false;
    state.studyRev = state.studyAllowRev && Math.random() < 0.3;
    renderStudy();
  }

  function renderStudy() {
    const masteredCount = Object.values(state.mastery).filter(Boolean).length;
    studyProgress.textContent = `${masteredCount} / ${DECK.length} mastered`;
    const c = state.studyCurrent;
    if (!c) return;
    const isMastered = Boolean(state.mastery[c.id]);

    studyStage.innerHTML = `
      <div class="study-card-wrap">
        <div class="study-art-col" id="studyCardArt" title="Click to flip">
          ${state.studyFlipped ? window.renderTarotCardSVG(c, state.studyRev) : window.renderTarotBackSVG()}
          <span class="muted-meta">${state.studyFlipped ? (state.studyRev ? 'REVERSED' : 'UPRIGHT') : 'CLICK CARD TO REVEAL'}</span>
        </div>
        <div class="modal-info">
          ${state.studyFlipped ? `
            <div class="modal-head">
              <div>
                <h2>${esc(c.name)} ${state.studyRev ? '(Rev)' : ''}</h2>
                <div class="pill-row">
                  <span class="pill">${esc(c.element)}</span>
                  <span class="pill">${esc(c.zodiac)}</span>
                  <span class="pill">${esc(c.hebrew)}</span>
                </div>
              </div>
              <button type="button" class="btn-action" id="studyMasterBtn">${isMastered ? '✓ MASTERED' : 'MARK MASTERED'}</button>
            </div>
            <div class="detail-block"><h3>MEANING</h3><p>${esc(state.studyRev ? c.reversed : c.upright)}</p></div>
            <div class="detail-block"><h3>ZODIACAL &amp; CABBALISTIC</h3><p><b>${esc(c.planet)}:</b> ${esc(c.astrology)}<br><b>${esc(c.path)}:</b> ${esc(c.cabbala)}</p></div>
          ` : `
            <div class="detail-block">
              <h3>STUDY PROMPT</h3>
              <p>Before flipping: recall the <b>Element</b>, <b>Zodiac/Planet</b>, <b>Cabbalistic Path/Sephirah</b>, and core <b>Upright &amp; Reversed</b> meaning, then click the card to check.</p>
            </div>
          `}
        </div>
      </div>
    `;
    document.getElementById('studyCardArt').onclick = () => { state.studyFlipped = !state.studyFlipped; renderStudy(); };
    const mBtn = document.getElementById('studyMasterBtn');
    if (mBtn) {
      mBtn.onclick = () => {
        state.mastery[c.id] = !state.mastery[c.id];
        saveJSON(STORAGE_MASTERY, state.mastery);
        renderStudy();
      };
    }
  }

  // TAB 3: Journal & Shaky-Cam Burst Photo Deduplicator
  const jDate = document.getElementById('jDate');
  jDate.value = new Date().toISOString().slice(0, 10);
  const jSelect = document.getElementById('jCardSelect');
  jSelect.innerHTML = DECK.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('');

  function renderPickedCards() {
    const el = document.getElementById('jPickedList');
    el.innerHTML = state.pickedCards.map((p, idx) => {
      const c = byId.get(p.id);
      return `<span class="picked-chip">${esc(c ? c.name : p.id)}${p.rev ? ' (R)' : ''} <button type="button" data-rm="${idx}">×</button></span>`;
    }).join('');
    el.querySelectorAll('[data-rm]').forEach((b) => {
      b.onclick = () => { state.pickedCards.splice(Number(b.dataset.rm), 1); renderPickedCards(); };
    });
  }

  document.getElementById('jAddCardBtn').onclick = () => {
    state.pickedCards.push({ id: jSelect.value, rev: document.getElementById('jCardRev').checked });
    renderPickedCards();
  };

  document.getElementById('journalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.pickedCards.length) return;
    state.journal.unshift({
      id: 'rd_' + Date.now(),
      date: jDate.value,
      spread: document.getElementById('jSpreadType').value,
      question: document.getElementById('jQuestion').value.trim(),
      cards: state.pickedCards.slice(),
      notes: document.getElementById('jNotes').value.trim(),
    });
    saveJSON(STORAGE_JOURNAL, state.journal);
    state.pickedCards = [];
    document.getElementById('jQuestion').value = '';
    document.getElementById('jNotes').value = '';
    renderPickedCards();
    renderJournal();
  });

  // Burst / Shaky-Cam Photo Deduplication (time-proximity <= 90s + 8x8 luma perceptual hash)
  async function computeLumaHash(file) {
    try {
      const bmp = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = 8; canvas.height = 8;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(bmp, 0, 0, 8, 8);
      bmp.close();
      const data = ctx.getImageData(0, 0, 8, 8).data;
      const lumas = [];
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) {
        const y = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        lumas.push(y); sum += y;
      }
      const avg = sum / lumas.length;
      return lumas.map((y) => (y >= avg ? '1' : '0')).join('');
    } catch (_) {
      return null;
    }
  }

  function hamming(a, b) {
    if (!a || !b || a.length !== b.length) return 999;
    let d = 0;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
    return d;
  }

  document.getElementById('photoFolderInput').addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || [])
      .filter((f) => /\.(jpe?g|png|heic|webp)$/i.test(f.name))
      .sort((a, b) => a.lastModified - b.lastModified);
    if (!files.length) return;

    const groups = [];
    for (const f of files) {
      const hash = await computeLumaHash(f);
      const prev = groups[groups.length - 1];
      const withinWindow = prev && (f.lastModified - prev.lastTs) <= 90 * 1000;
      const visuallyClose = prev && hash && prev.hash ? hamming(hash, prev.hash) <= 14 : true;
      if (withinWindow && visuallyClose) {
        prev.files.push(f);
        prev.lastTs = f.lastModified;
      } else {
        groups.push({ firstTs: f.lastModified, lastTs: f.lastModified, hash, files: [f] });
      }
    }

    const dupCount = files.length - groups.length;
    state.lastDedupInfo = { totalPhotos: files.length, uniqueSpreads: groups.length, duplicatesSkipped: dupCount };
    groups.forEach((g) => {
      const d = new Date(g.firstTs).toISOString().slice(0, 10);
      const names = g.files.map((f) => f.name).join(', ');
      state.journal.unshift({
        id: 'photo_' + g.firstTs + '_' + Math.random().toString(36).slice(2, 5),
        date: d,
        spread: 'Photo Spread (Imported)',
        question: g.files[0].name,
        cards: [],
        notes: g.files.length > 1 ? `Deduplicated ${g.files.length} burst shots (${names}) → counted once.` : `Imported from ${names}.`,
      });
    });
    saveJSON(STORAGE_JOURNAL, state.journal);
    renderJournal();
  });

  function renderJournal() {
    document.getElementById('jCountLabel').textContent = `${state.journal.length} spread${state.journal.length === 1 ? '' : 's'}`;
    const rep = document.getElementById('dedupReport');
    if (state.lastDedupInfo) {
      rep.hidden = false;
      rep.textContent = `Scanned ${state.lastDedupInfo.totalPhotos} photos → ${state.lastDedupInfo.uniqueSpreads} unique spreads (${state.lastDedupInfo.duplicatesSkipped} shaky/burst duplicates merged).`;
    } else {
      rep.hidden = true;
    }

    const list = document.getElementById('journalList');
    if (!state.journal.length) {
      list.innerHTML = `<div class="muted-meta">No spreads logged yet. Log a reading on the left or import an exported photo folder.</div>`;
      return;
    }
    list.innerHTML = state.journal.map((entry, idx) => `
      <div class="journal-entry">
        <div class="panel-head">
          <strong>${esc(entry.date)} &middot; ${esc(entry.spread)}</strong>
          <button type="button" class="btn-mini" data-del-entry="${idx}">×</button>
        </div>
        ${entry.question ? `<div class="muted-meta">${esc(entry.question)}</div>` : ''}
        ${entry.cards && entry.cards.length ? `<div class="entry-cards">${entry.cards.map((p) => {
          const c = byId.get(p.id);
          return c ? `<div class="entry-mini-card" data-open-cid="${c.id}" data-open-rev="${p.rev ? '1' : '0'}">${window.renderTarotCardSVG(c, p.rev)}<span>${esc(c.name)}${p.rev ? ' (R)' : ''}</span></div>` : '';
        }).join('')}</div>` : ''}
        ${entry.notes ? `<p style="font-size:0.8rem;color:var(--ink)">${esc(entry.notes)}</p>` : ''}
      </div>
    `).join('');

    list.querySelectorAll('[data-del-entry]').forEach((b) => {
      b.onclick = () => { state.journal.splice(Number(b.dataset.delEntry), 1); saveJSON(STORAGE_JOURNAL, state.journal); renderJournal(); };
    });
    list.querySelectorAll('[data-open-cid]').forEach((el) => {
      el.onclick = () => openCardModal(el.dataset.openCid, el.dataset.openRev === '1');
    });
  }

  // TAB 4: Statistics
  document.querySelectorAll('#statsWindowFilter [data-swin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.statsWindow = btn.dataset.swin;
      document.querySelectorAll('#statsWindowFilter [data-swin]').forEach((b) => b.classList.toggle('active', b === btn));
      renderStats();
    });
  });

  function renderStats() {
    const spreads = state.journal.filter((s) => {
      if (state.statsWindow === 'new') return (s.date || '') >= '2026-10-26';
      if (state.statsWindow === 'later') return (s.date || '') >= '2026-10-19' && (s.date || '') <= '2026-10-25';
      if (state.statsWindow === 'earlier') return (s.date || '') < '2026-10-19';
      return true;
    });
    const drawn = [];
    const elemCounts = { Fire: 0, Water: 0, Air: 0, Earth: 0 };
    const suitCounts = { major: 0, wands: 0, cups: 0, swords: 0, pentacles: 0 };
    const cardFreq = {};
    const revByCard = {};
    const pairFreq = {};
    const rankFreq = {};
    const posStats = [0, 1, 2].map(() => ({ total: 0, rev: 0, major: 0, freq: {} }));
    const echoes = [];
    let revCount = 0;
    let courtCount = 0;
    let pipCount = 0;

    spreads.forEach((s, idx) => {
      const cards = s.cards || [];
      const uniqIds = [...new Set(cards.map((p) => p.id))].sort();
      for (let a = 0; a < uniqIds.length; a++) {
        for (let b = a + 1; b < uniqIds.length; b++) {
          const key = `${uniqIds[a]}|${uniqIds[b]}`;
          pairFreq[key] = (pairFreq[key] || 0) + 1;
        }
      }
      if (idx > 0) {
        const prevIds = new Set((spreads[idx - 1].cards || []).map((p) => p.id));
        const shared = uniqIds.filter((id) => prevIds.has(id));
        if (shared.length) echoes.push(...shared);
      }

      cards.forEach((p, pos) => {
        drawn.push(p);
        const c = byId.get(p.id);
        if (!c) return;
        if (p.rev) {
          revCount++;
          revByCard[p.id] = (revByCard[p.id] || 0) + 1;
        }
        elemCounts[c.element] = (elemCounts[c.element] || 0) + 1;
        suitCounts[c.suit] = (suitCounts[c.suit] || 0) + 1;
        cardFreq[c.id] = (cardFreq[c.id] || 0) + 1;

        if (c.arcana === 'minor') {
          const rank = c.id.split('_')[1];
          rankFreq[rank] = (rankFreq[rank] || 0) + 1;
          if (['page', 'knight', 'queen', 'king'].includes(rank)) courtCount++;
          else pipCount++;
        }

        if (pos < 3) {
          const ps = posStats[pos];
          ps.total++;
          if (p.rev) ps.rev++;
          if (c.arcana === 'major') ps.major++;
          ps.freq[c.id] = (ps.freq[c.id] || 0) + 1;
        }
      });
    });

    const uniqueCardsSeen = Object.keys(cardFreq).length;
    const totalCards = drawn.length || 1;
    const majorPct = Math.round((suitCounts.major / totalCards) * 100);
    const revPct = drawn.length ? Math.round((revCount / drawn.length) * 100) : 0;

    const topCards = Object.entries(cardFreq).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const topPairs = Object.entries(pairFreq).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const minBiasSample = spreads.length >= 25 ? 4 : 2;
    const revBiased = Object.entries(cardFreq)
      .filter(([, n]) => n >= minBiasSample)
      .map(([id, n]) => ({ id, n, rev: revByCard[id] || 0, pct: Math.round(((revByCard[id] || 0) / n) * 100) }))
      .sort((a, b) => b.pct - a.pct || b.n - a.n)
      .slice(0, 8);

    const topRanks = Object.entries(rankFreq).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const echoCounts = {};
    echoes.forEach((id) => { echoCounts[id] = (echoCounts[id] || 0) + 1; });
    const topEchoes = Object.entries(echoCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

    const maxElem = Math.max(1, ...Object.values(elemCounts));
    const maxSuit = Math.max(1, ...Object.values(suitCounts));
    const maxRank = Math.max(1, ...(topRanks.map((r) => r[1])));

    const topCardObj = topCards[0] ? byId.get(topCards[0][0]) : null;
    const topPairObj = topPairs[0] ? topPairs[0][0].split('|').map((id) => byId.get(id)?.name || id).join(' + ') : null;
    const topRevObj = revBiased[0] ? byId.get(revBiased[0].id) : null;
    const topElem = Object.entries(elemCounts).sort((a, b) => b[1] - a[1])[0];
    const topRankObj = topRanks[0];

    const patternPills = [];
    if (drawn.length) {
      patternPills.push({
        k: 'DECK COVERAGE',
        v: `${uniqueCardsSeen} / ${DECK.length} cards seen (${Math.round((uniqueCardsSeen / Math.max(1, DECK.length)) * 100)}%)`,
        s: uniqueCardsSeen === DECK.length ? 'Every card in the 78-card deck has appeared' : `${DECK.length - uniqueCardsSeen} cards not yet drawn in this window`,
      });
      if (topCardObj) {
        patternPills.push({
          k: 'MOST DRAWN CARD',
          v: `${topCardObj.name} (${topCards[0][1]}×)`,
          s: `${revByCard[topCardObj.id] || 0} reversed · ${topCards[0][1] - (revByCard[topCardObj.id] || 0)} upright`,
        });
      }
      if (topPairObj) {
        patternPills.push({
          k: 'STRONGEST PAIR',
          v: `${topPairObj}`,
          s: `Appeared together in ${topPairs[0][1]} spreads`,
        });
      }
      if (topRevObj && revBiased[0].pct >= 65) {
        patternPills.push({
          k: 'REVERSAL MAGNET',
          v: `${topRevObj.name} (${revBiased[0].rev}/${revBiased[0].n})`,
          s: `${revBiased[0].pct}% reversed when drawn`,
        });
      }
      if (topElem && topElem[1] > 0) {
        patternPills.push({
          k: 'DOMINANT ELEMENT & RANK',
          v: `${topElem[0]} (${Math.round((topElem[1] / totalCards) * 100)}%)${topRankObj ? ` · ${topRankObj[0].toUpperCase()}s (${topRankObj[1]}×)` : ''}`,
          s: `Major Arcana: ${majorPct}% (random baseline: 28%)`,
        });
      }
      if (spreads.length > 1) {
        patternPills.push({
          k: 'BACK-TO-BACK ECHOES',
          v: `${echoes.length} card repeat${echoes.length === 1 ? '' : 's'} across consecutive spreads`,
          s: topEchoes.length ? `Top echo: ${byId.get(topEchoes[0][0])?.name || topEchoes[0][0]} (${topEchoes[0][1]}×)` : 'No consecutive repeats',
        });
      }
    }

    const fmtRank = (r) => (['page', 'knight', 'queen', 'king'].includes(r) ? r.toUpperCase() : r === '1' ? 'ACE' : `${r}s`);

    const gridEl = document.getElementById('statsGrid');
    gridEl.innerHTML = `
      <div class="stat-card stat-wide">
        <h3>REPEATING PATTERNS &amp; HIGHLIGHTS</h3>
        ${patternPills.length ? `<div class="pattern-grid">${patternPills.map((p) => `
          <div class="pattern-pill">
            <span class="pat-k">${esc(p.k)}</span>
            <span class="pat-v">${esc(p.v)}</span>
            <span class="pat-s">${esc(p.s)}</span>
          </div>`).join('')}</div>` : '<div class="muted-meta">Log spreads with cards to reveal repeating patterns.</div>'}
      </div>

      <div class="stat-card">
        <h3>UNIQUE SPREADS</h3>
        <div class="stat-big">${spreads.length}</div>
        <div class="muted-meta">${drawn.length} cards drawn &middot; ${revPct}% reversed &middot; ${uniqueCardsSeen}/${DECK.length} deck</div>
        <div class="bar-row"><span class="bar-lbl">MAJOR</span><div class="bar-track"><div class="bar-fill" style="width:${majorPct}%"></div></div><span>${majorPct}%</span></div>
        <div class="bar-row"><span class="bar-lbl">COURT</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((courtCount / totalCards) * 100)}%"></div></div><span>${Math.round((courtCount / totalCards) * 100)}%</span></div>
        <div class="bar-row"><span class="bar-lbl">PIP (1–10)</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((pipCount / totalCards) * 100)}%"></div></div><span>${Math.round((pipCount / totalCards) * 100)}%</span></div>
      </div>

      <div class="stat-card">
        <h3>ELEMENTAL BALANCE</h3>
        ${Object.entries(elemCounts).map(([k, v]) => `<div class="bar-row"><span class="bar-lbl">${k}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / maxElem) * 100}%"></div></div><span>${v} (${drawn.length ? Math.round((v / totalCards) * 100) : 0}%)</span></div>`).join('')}
      </div>

      <div class="stat-card">
        <h3>ARCANA &amp; SUITS</h3>
        ${Object.entries(suitCounts).map(([k, v]) => `<div class="bar-row"><span class="bar-lbl">${k.toUpperCase()}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / maxSuit) * 100}%"></div></div><span>${v} (${drawn.length ? Math.round((v / totalCards) * 100) : 0}%)</span></div>`).join('')}
      </div>

      <div class="stat-card">
        <h3>MOST FREQUENT CARDS</h3>
        ${topCards.length ? topCards.map(([id, cnt]) => {
          const c = byId.get(id);
          const r = revByCard[id] || 0;
          return `<div class="bar-row clickable" data-stat-cid="${esc(id)}" title="Click to inspect ${esc(c ? c.name : id)}"><span class="bar-lbl">${esc(c ? c.name : id)}</span><div class="bar-track"><div class="bar-fill" style="width:${(cnt / topCards[0][1]) * 100}%"></div></div><span>${cnt}${r ? ` (${r}r)` : ''}</span></div>`;
        }).join('') : '<div class="muted-meta">Log spreads with cards to see frequencies.</div>'}
      </div>

      <div class="stat-card">
        <h3>RECURRING CARD PAIRS</h3>
        ${topPairs.length ? topPairs.map(([key, cnt]) => {
          const names = key.split('|').map((id) => byId.get(id)?.name || id).join(' + ');
          return `<div class="bar-row"><span class="bar-lbl" title="${esc(names)}">${esc(names)}</span><div class="bar-track"><div class="bar-fill" style="width:${(cnt / topPairs[0][1]) * 100}%"></div></div><span>${cnt}×</span></div>`;
        }).join('') : '<div class="muted-meta">No repeated card pairs in this window yet.</div>'}
      </div>

      <div class="stat-card">
        <h3>REVERSAL BIAS (${minBiasSample}+ DRAWS)</h3>
        ${revBiased.length ? revBiased.map((item) => {
          const c = byId.get(item.id);
          return `<div class="bar-row clickable" data-stat-cid="${esc(item.id)}" title="${item.rev} reversed of ${item.n}"><span class="bar-lbl">${esc(c ? c.name : item.id)}</span><div class="bar-track"><div class="bar-fill" style="width:${item.pct}%"></div></div><span>${item.rev}/${item.n}</span></div>`;
        }).join('') : '<div class="muted-meta">Not enough repeat draws in this window.</div>'}
      </div>

      <div class="stat-card">
        <h3>NUMBERS &amp; COURT RANKS</h3>
        ${topRanks.length ? topRanks.map(([rank, cnt]) => `<div class="bar-row"><span class="bar-lbl">${fmtRank(rank)}</span><div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxRank) * 100}%"></div></div><span>${cnt}</span></div>`).join('') : '<div class="muted-meta">No minor arcana drawn in this window.</div>'}
      </div>

      <div class="stat-card">
        <h3>POSITION &amp; ECHO TENDENCIES</h3>
        ${posStats.map((ps, i) => {
          const rPct = ps.total ? Math.round((ps.rev / ps.total) * 100) : 0;
          const mPct = ps.total ? Math.round((ps.major / ps.total) * 100) : 0;
          const topP = Object.entries(ps.freq).sort((a, b) => b[1] - a[1])[0];
          const topName = topP ? (byId.get(topP[0])?.name || topP[0]) : '—';
          return `<div class="bar-row"><span class="bar-lbl">POS ${i + 1} (${rPct}%r)</span><div class="bar-track"><div class="bar-fill" style="width:${rPct}%"></div></div><span>${mPct}%M</span></div>
                  <div class="muted-meta" style="margin-top:-0.3rem">Top Pos ${i + 1}: ${esc(topName)}${topP ? ` (${topP[1]}×)` : ''}</div>`;
        }).join('')}
      </div>
    `;

    gridEl.querySelectorAll('[data-stat-cid]').forEach((el) => {
      el.onclick = () => openCardModal(el.dataset.statCid, false);
    });
  }

  // Export / Import JSON
  document.getElementById('exportJsonBtn').onclick = () => {
    const blob = new Blob([JSON.stringify({ journal: state.journal, mastery: state.mastery }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `arcana_tarot_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  document.getElementById('importJsonInput').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (Array.isArray(data.journal)) { state.journal = data.journal; saveJSON(STORAGE_JOURNAL, state.journal); }
      if (data.mastery && typeof data.mastery === 'object') { state.mastery = data.mastery; saveJSON(STORAGE_MASTERY, state.mastery); }
      renderJournal(); renderStats();
    } catch (_) {}
  });

  renderLibrary();
  renderJournal();
})();
