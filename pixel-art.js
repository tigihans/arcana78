// Sleek 24x34 Crisp-Edge Pixel-Art SVG Renderer for all 78 Tarot Cards
(function () {
  const PALETTES = {
    major:     { bg: '#12101d', frame: '#d8b467', accent: '#f7d88a', glow: '#9d7bff', dim: '#3d335c' },
    wands:     { bg: '#190f10', frame: '#e86a3a', accent: '#ffb35c', glow: '#ff4d2e', dim: '#4d231a' },
    cups:      { bg: '#0c1522', frame: '#4fa3e3', accent: '#8be0ff', glow: '#3b73c9', dim: '#1b3554' },
    swords:    { bg: '#11161d', frame: '#9bb3cc', accent: '#e5f1ff', glow: '#6c8aa8', dim: '#2a3747' },
    pentacles: { bg: '#0f1812', frame: '#53b87a', accent: '#d9c46c', glow: '#2e8755', dim: '#1d3b29' },
  };

  // 12x12 pixel sprites ('.' = transparent, 'A' = accent, 'F' = frame, 'G' = glow, 'W' = white/star)
  const MAJOR_SPRITES = {
    fool: [
      '.......AAA..',
      '......AAAAA.',
      '.......AAA..',
      '..WW........',
      '.WWWW.......',
      '..FF........',
      '..FF..GGGG..',
      '..FFF.......',
      '..FFFF......',
      '..FFFFF.....',
      '..FFFFFF....',
      '..FFFFFFF...',
    ],
    magician: [
      '..AAA..AAA..',
      '.A...AA...A.',
      '..AAA..AAA..',
      '.....WW.....',
      '.....AA.....',
      '..F..AA..G..',
      '.FFF.AA.GGG.',
      '..F..AA..G..',
      '............',
      '.FFFFFFFFFF.',
      '.F.A.G.W.F..',
      '............',
    ],
    priestess: [
      '..WW....AA..',
      '.WW......AA.',
      '.WW..GG..AA.',
      '.WW.GGGG.AA.',
      '.WW.GGGG.AA.',
      '.WW..GG..AA.',
      '.WW......AA.',
      '.WW.FFFF.AA.',
      '.WW.F..F.AA.',
      '.WW.F..F.AA.',
      '..AA....WW..',
      '............',
    ],
    empress: [
      '....AAAA....',
      '...A....A...',
      '..A..AA..A..',
      '..A..AA..A..',
      '...A....A...',
      '....AAAA....',
      '.....AA.....',
      '...AAAAAA...',
      '.....AA.....',
      '....GGGG....',
      '...GGGGGG...',
      '............',
    ],
    emperor: [
      '..A..AA..A..',
      '..AAAAAAAA..',
      '..FFFFFFFF..',
      '....FFFF....',
      '....FAAF....',
      '...FFFFFF...',
      '..FFFFFFFF..',
      '..FF.AA.FF..',
      '..FF.AA.FF..',
      '..FF....FF..',
      '.FFFF..FFFF.',
      '............',
    ],
    hierophant: [
      '.....AA.....',
      '....AAAA....',
      '.....AA.....',
      '..F......F..',
      '.F.F....F.F.',
      '..FF....FF..',
      '...FF..FF...',
      '....FFFF....',
      '...FF..FF...',
      '..FF....FF..',
      '..AA....AA..',
      '............',
    ],
    lovers: [
      '....AAAA....',
      '...AAAAAA...',
      '....AAAA....',
      '............',
      '.GG......FF.',
      'GGGG....FFFF',
      'GGGG....FFFF',
      '.GG..AA..FF.',
      '....AAAA....',
      '.....AA.....',
      '............',
      '............',
    ],
    chariot: [
      '...WWWWWW...',
      '..WFFFFFFW..',
      '..FFFFFFFF..',
      '..FF.AA.FF..',
      '..FFFFFFFF..',
      '.GGGGGGGGGG.',
      '.GG......GG.',
      'AAA......AAA',
      'A.A......A.A',
      'AAA......AAA',
      '............',
      '............',
    ],
    strength: [
      '..AAA..AAA..',
      '.A...AA...A.',
      '..AAA..AAA..',
      '............',
      '...FFFFFF...',
      '..FFFFFFFF..',
      '..FFAAAAFF..',
      '..FFAAAAFF..',
      '...FFFFFF...',
      '...FF..FF...',
      '..FF....FF..',
      '............',
    ],
    hermit: [
      '.....FF.....',
      '....FFFF....',
      '....FWWF....',
      '....FAAF....',
      '....FFFF....',
      '.....FF.....',
      '...GGGGGG...',
      '....GGGG....',
      '....GGGG....',
      '....GGGG....',
      '...GGGGGG...',
      '............',
    ],
    wheel: [
      '...AAAAAA...',
      '..A..AA..A..',
      '.A.A.AA.A.A.',
      '.A..AAAA..A.',
      'AAAAAAAAAAAA',
      'AAAAAWWAAAAA',
      'AAAAAAAAAAAA',
      '.A..AAAA..A.',
      '.A.A.AA.A.A.',
      '..A..AA..A..',
      '...AAAAAA...',
      '............',
    ],
    justice: [
      '.....AA.....',
      '.....AA.....',
      '.AAAAAAAAAA.',
      '.F........F.',
      'F.F......F.F',
      'FFF......FFF',
      '.....AA.....',
      '.....AA.....',
      '.....AA.....',
      '....AAAA....',
      '...AAAAAA...',
      '............',
    ],
    hanged: [
      '.FFFFFFFFFF.',
      '.....FF.....',
      '.....FF.....',
      '....FGGF....',
      '...GGGGGG...',
      '....GGGG....',
      '.....GG.....',
      '....AAAA....',
      '...A.WW.A...',
      '....AAAA....',
      '............',
      '............',
    ],
    death: [
      '...WWWWWW...',
      '..WWWWWWWW..',
      '..WW.WW.WW..',
      '..WWWWWWWW..',
      '...WWWWWW...',
      '...W.WW.W...',
      '............',
      '....GGGG....',
      '...GGFFGG...',
      '....GGGG....',
      '.....GG.....',
      '............',
    ],
    temperance: [
      '.AAA........',
      '..A.........',
      '....W.......',
      '.....W......',
      '......W.....',
      '.......W....',
      '........W...',
      '.......AAA..',
      '........A...',
      '.......AAA..',
      '............',
      '............',
    ],
    devil: [
      '.AA......AA.',
      '..AA....AA..',
      '....AAAA....',
      '...A.WW.A...',
      '..A..AA..A..',
      '.AAAAAAAAAA.',
      '..A.A..A.A..',
      '...A....A...',
      '....A..A....',
      '.....AA.....',
      '............',
      '............',
    ],
    tower: [
      '.........AA.',
      '.......AAA..',
      '.....AAA....',
      '...AAA......',
      '..FFFFFFFF..',
      '...FFFFFF...',
      '...FFWWFF...',
      '...FFFFFF...',
      '...FFFFFF...',
      '..FFFFFFFF..',
      '..FFFFFFFF..',
      '............',
    ],
    star: [
      '.....AA.....',
      '.....AA.....',
      '...A.AA.A...',
      '.AAAAAAAAAA.',
      '...A.AA.A...',
      '.....AA.....',
      '............',
      '..GGGGGGGG..',
      '.GG..GG..GG.',
      '............',
      '.GGGGGGGGGG.',
      '............',
    ],
    moon: [
      '....AAAA....',
      '...AA.......',
      '..AA........',
      '..AA........',
      '...AA.......',
      '....AAAA....',
      '.FF......FF.',
      '.FF......FF.',
      '.FF..GG..FF.',
      '.FF.GGGG.FF.',
      '.FF......FF.',
      '............',
    ],
    sun: [
      '..A..AA..A..',
      '...A.AA.A...',
      '....AAAA....',
      '.AAAAAAAAAA.',
      '..AAAAAAAA..',
      '..AAAAAAAA..',
      '.AAAAAAAAAA.',
      '....AAAA....',
      '...A.AA.A...',
      '..A..AA..A..',
      '............',
      '............',
    ],
    judgement: [
      '.....AA.....',
      '....AAAA....',
      '...AAAAAA...',
      '.....AA.....',
      '....WWWW....',
      '....W..W....',
      '....WWWW....',
      '..FF....FF..',
      '.FFFF..FFFF.',
      '..FF....FF..',
      '............',
      '............',
    ],
    world: [
      '...GGGGGG...',
      '..GG....GG..',
      '.GG..AA..GG.',
      '.GG.AAAA.GG.',
      '.GG.AAAA.GG.',
      '.GG..AA..GG.',
      '..GG....GG..',
      '...GGGGGG...',
      '.W........W.',
      '............',
      '.W........W.',
      '............',
    ],
  };

  const SUIT_SPRITE = {
    wands: [
      '.....AA.....',
      '....AAAA....',
      '....A..A....',
      '.....FF.....',
      '.....FF.....',
      '....FFFF....',
      '.....FF.....',
      '.....FF.....',
      '.....FF.....',
      '.....FF.....',
      '....FFFF....',
      '............',
    ],
    cups: [
      '..AAAAAAAA..',
      '..AAAAAAAA..',
      '...AAAAAA...',
      '...AAAAAA...',
      '....AAAA....',
      '.....FF.....',
      '.....FF.....',
      '.....FF.....',
      '....FFFF....',
      '...FFFFFF...',
      '............',
      '............',
    ],
    swords: [
      '.....WW.....',
      '....WWWW....',
      '....WWWW....',
      '....WWWW....',
      '....WWWW....',
      '....WWWW....',
      '....WWWW....',
      '..AAAAAAAA..',
      '.....AA.....',
      '.....AA.....',
      '....AAAA....',
      '............',
    ],
    pentacles: [
      '...AAAAAA...',
      '..AA....AA..',
      '.AA..AA..AA.',
      '.AA.AAAA.AA.',
      '.AAAAAAAAA..',
      '.AA..AA..AA.',
      '.AA.A..A.AA.',
      '..AA....AA..',
      '...AAAAAA...',
      '............',
      '............',
      '............',
    ],
  };

  const PIP_POSITIONS = {
    2:  [[12, 11], [12, 23]],
    3:  [[12, 10], [8, 22], [16, 22]],
    4:  [[8, 12], [16, 12], [8, 22], [16, 22]],
    5:  [[8, 11], [16, 11], [12, 17], [8, 23], [16, 23]],
    6:  [[8, 10], [16, 10], [8, 17], [16, 17], [8, 24], [16, 24]],
    7:  [[8, 10], [16, 10], [12, 13.5], [8, 17], [16, 17], [8, 24], [16, 24]],
    8:  [[8, 9], [16, 9], [8, 14.5], [16, 14.5], [8, 20], [16, 20], [8, 25.5], [16, 25.5]],
    9:  [[8, 9], [16, 9], [8, 14.5], [16, 14.5], [12, 17.5], [8, 20.5], [16, 20.5], [8, 26], [16, 26]],
    10: [[8, 9], [16, 9], [12, 12], [8, 15.5], [16, 15.5], [8, 20.5], [16, 20.5], [12, 23.5], [8, 26.5], [16, 26.5]],
  };

  function rect(x, y, w, h, fill) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  }

  function drawSprite(sprite, ox, oy, pal) {
    let out = '';
    const map = { A: pal.accent, F: pal.frame, G: pal.glow, W: '#ffffff' };
    for (let y = 0; y < sprite.length; y++) {
      const row = sprite[y];
      for (let x = 0; x < row.length; x++) {
        const c = row[x];
        if (c !== '.' && map[c]) {
          out += rect(ox + x, oy + y, 1, 1, map[c]);
        }
      }
    }
    return out;
  }

  function drawSuitPip(suit, cx, cy, pal) {
    const x = Math.round(cx - 1);
    const y = Math.round(cy - 1);
    if (suit === 'wands') {
      return rect(x + 1, y, 1, 3, pal.frame) + rect(x + 1, y - 1, 1, 1, pal.accent);
    }
    if (suit === 'cups') {
      return rect(x, y, 3, 2, pal.accent) + rect(x + 1, y + 2, 1, 1, pal.frame);
    }
    if (suit === 'swords') {
      return rect(x + 1, y - 1, 1, 3, '#e5f1ff') + rect(x, y + 2, 3, 1, pal.accent);
    }
    // pentacles
    return rect(x, y, 3, 3, pal.accent) + rect(x + 1, y + 1, 1, 1, pal.bg);
  }

  function drawCourtCrown(rank, pal) {
    if (rank === 'page') {
      return rect(9, 7, 6, 1, pal.accent) + rect(10, 6, 1, 1, pal.accent) + rect(13, 6, 1, 1, pal.accent);
    }
    if (rank === 'knight') {
      return rect(8, 7, 8, 1, pal.accent) + rect(9, 5, 2, 2, pal.frame) + rect(13, 5, 2, 2, pal.frame);
    }
    if (rank === 'queen') {
      return rect(8, 7, 8, 1, pal.accent) + rect(8, 5, 1, 2, '#fff') + rect(11, 5, 2, 2, pal.accent) + rect(15, 5, 1, 2, '#fff');
    }
    // king
    return rect(7, 7, 10, 1, pal.accent) + rect(7, 4, 2, 3, pal.accent) + rect(11, 4, 2, 3, '#fff') + rect(15, 4, 2, 3, pal.accent);
  }

  window.renderTarotCardSVG = function (card, reversed = false) {
    const pal = PALETTES[card.suit] || PALETTES.major;
    let body = '';

    // Base + pixel border + corner studs
    body += rect(0, 0, 24, 34, pal.bg);
    body += rect(1, 1, 22, 1, pal.frame) + rect(1, 32, 22, 1, pal.frame);
    body += rect(1, 1, 1, 32, pal.frame) + rect(22, 1, 1, 32, pal.frame);
    body += rect(3, 3, 18, 1, pal.dim) + rect(3, 30, 18, 1, pal.dim);
    body += rect(2, 2, 1, 1, pal.accent) + rect(21, 2, 1, 1, pal.accent) + rect(2, 31, 1, 1, pal.accent) + rect(21, 31, 1, 1, pal.accent);

    if (card.arcana === 'major') {
      const sprite = MAJOR_SPRITES[card.motif] || MAJOR_SPRITES.sun;
      body += drawSprite(sprite, 6, 11, pal);
    } else if (card.num === 1) {
      body += drawSprite(SUIT_SPRITE[card.suit], 6, 11, pal);
    } else if (card.num >= 2 && card.num <= 10) {
      const pts = PIP_POSITIONS[card.num] || [];
      pts.forEach(([px, py]) => {
        body += drawSuitPip(card.suit, px, py, pal);
      });
    } else {
      const rank = card.name.split(' ')[0].toLowerCase();
      body += drawCourtCrown(rank, pal);
      body += drawSprite(SUIT_SPRITE[card.suit], 6, 13, pal);
    }

    const inner = reversed
      ? `<g transform="rotate(180 12 17)">${body}</g>`
      : body;

    return `<svg class="pixel-card-svg" viewBox="0 0 24 34" shape-rendering="crispEdges" aria-hidden="true">${inner}</svg>`;
  };

  window.renderTarotBackSVG = function () {
    const bg = '#10121c', f = '#c8a65a', d = '#262b45', w = '#e8d9ff';
    let b = rect(0, 0, 24, 34, bg);
    b += rect(1, 1, 22, 1, f) + rect(1, 32, 22, 1, f) + rect(1, 1, 1, 32, f) + rect(22, 1, 1, 32, f);
    b += rect(3, 3, 18, 28, d);
    b += rect(4, 4, 16, 26, bg);
    // Pixel diamond/star mandala
    b += rect(11, 9, 2, 16, f) + rect(7, 16, 10, 2, f);
    b += rect(9, 13, 6, 8, d) + rect(11, 15, 2, 4, w);
    b += rect(6, 7, 1, 1, w) + rect(17, 7, 1, 1, w) + rect(6, 26, 1, 1, w) + rect(17, 26, 1, 1, w);
    return `<svg class="pixel-card-svg" viewBox="0 0 24 34" shape-rendering="crispEdges" aria-hidden="true">${b}</svg>`;
  };
})();
