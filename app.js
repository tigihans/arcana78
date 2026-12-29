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
    const spreadCounts = {};
    spreads.forEach((s) => {
      spreadCounts[s.spread] = (spreadCounts[s.spread] || 0) + 1;
      (s.cards || []).forEach((p) => drawn.push(p));
    });

    const elemCounts = { Fire: 0, Water: 0, Air: 0, Earth: 0 };
    const suitCounts = { major: 0, wands: 0, cups: 0, swords: 0, pentacles: 0 };
    const cardFreq = {};
    let revCount = 0;

    drawn.forEach((p) => {
      const c = byId.get(p.id);
      if (!c) return;
      if (p.rev) revCount++;
      elemCounts[c.element] = (elemCounts[c.element] || 0) + 1;
      suitCounts[c.suit] = (suitCounts[c.suit] || 0) + 1;
      cardFreq[c.id] = (cardFreq[c.id] || 0) + 1;
    });

    const topCards = Object.entries(cardFreq).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const maxElem = Math.max(1, ...Object.values(elemCounts));
    const maxSuit = Math.max(1, ...Object.values(suitCounts));

    document.getElementById('statsGrid').innerHTML = `
      <div class="stat-card">
        <h3>UNIQUE SPREADS</h3>
        <div class="stat-big">${spreads.length}</div>
        <div class="muted-meta">${drawn.length} total cards drawn &middot; ${drawn.length ? Math.round((revCount / drawn.length) * 100) : 0}% reversed</div>
        ${Object.entries(spreadCounts).map(([k, v]) => `<div class="bar-row"><span>${esc(k.slice(0, 12))}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / Math.max(1, spreads.length)) * 100}%"></div></div><span>${v}</span></div>`).join('')}
      </div>
      <div class="stat-card">
        <h3>ELEMENTAL BALANCE</h3>
        ${Object.entries(elemCounts).map(([k, v]) => `<div class="bar-row"><span>${k}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / maxElem) * 100}%"></div></div><span>${v}</span></div>`).join('')}
      </div>
      <div class="stat-card">
        <h3>ARCANA &amp; SUITS</h3>
        ${Object.entries(suitCounts).map(([k, v]) => `<div class="bar-row"><span>${k.toUpperCase()}</span><div class="bar-track"><div class="bar-fill" style="width:${(v / maxSuit) * 100}%"></div></div><span>${v}</span></div>`).join('')}
      </div>
      <div class="stat-card">
        <h3>MOST FREQUENT CARDS</h3>
        ${topCards.length ? topCards.map(([id, cnt]) => {
          const c = byId.get(id);
          return `<div class="bar-row"><span>${esc(c ? c.name.slice(0, 13) : id)}</span><div class="bar-track"><div class="bar-fill" style="width:${(cnt / topCards[0][1]) * 100}%"></div></div><span>${cnt}</span></div>`;
        }).join('') : '<div class="muted-meta">Log spreads with cards to see frequencies.</div>'}
      </div>
    `;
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
