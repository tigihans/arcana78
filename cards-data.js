// Complete 78-Card Tarot Dataset
// Synthesizes Rider-Waite-Smith (A.E. Waite), Thoth (Aleister Crowley), Golden Dawn, B.O.T.A. (Paul Foster Case), and Rachel Pollack.
// Includes Zodiacal/Planetary decanates and Cabbalistic (Hebrew letter, Sephirah, Path, Four Worlds) attributions.

window.TAROT_MAJORS = [
  {
    id: 'major_0', num: 0, numeral: '0', name: 'The Fool', arcana: 'major', suit: 'major', element: 'Air',
    zodiac: 'Uranus (Air)', planet: 'Uranus', hebrew: 'א Aleph (Ox)', path: '11th Path: Kether → Chokmah', world: 'Atziluth / Ruach',
    motif: 'fool',
    keywords: ['beginnings', 'leap of faith', 'innocence', 'infinite potential'],
    upright: 'Stepping into the unknown with unconditioned trust. Pure potential before form; openness to synchronicity and a fresh cycle.',
    reversed: 'Recklessness, ignoring obvious warning signs, fear of taking the first step, or scattered energy.',
    cabbala: 'Aleph represents the Breath of Life and the supernal Air connecting the Crown (Kether) to Wisdom (Chokmah)—the divine zero that precedes manifestation.',
    astrology: 'Uranus / Elemental Air: sudden awakening, liberation from convention, lightning-flash insight.',
    advice: 'Trust your curiosity and begin before you feel completely ready, while staying aware of the cliff edge.',
    shadow: 'Foolishness disguised as spontaneity; refusing responsibility for where you land.'
  },
  {
    id: 'major_1', num: 1, numeral: 'I', name: 'The Magician', arcana: 'major', suit: 'major', element: 'Air',
    zodiac: 'Mercury', planet: 'Mercury', hebrew: 'ב Beth (House)', path: '12th Path: Kether → Binah', world: 'Atziluth',
    motif: 'magician',
    keywords: ['willpower', 'skill', 'manifestation', 'channeling'],
    upright: 'All four tools (Wands, Cups, Swords, Pentacles) are on the table. Focused will, clear communication, and turning ideas into tangible reality.',
    reversed: 'Manipulation, self-doubt, scattered focus, or unused talent.',
    cabbala: 'Beth ("House") is the vessel of consciousness linking Kether to Understanding (Binah). The Magician draws Supernal Light down through focused attention.',
    astrology: 'Mercury: swift intellect, dexterity, speech, and conscious mediation between spirit and matter.',
    advice: 'Focus on one clear intention and use the skills and resources already in front of you.',
    shadow: 'Trickery, grandiosity, or performing competence without substance.'
  },
  {
    id: 'major_2', num: 2, numeral: 'II', name: 'The High Priestess', arcana: 'major', suit: 'major', element: 'Water',
    zodiac: 'Moon', planet: 'Moon', hebrew: 'ג Gimel (Camel)', path: '13th Path: Kether → Tiphareth', world: 'Briah',
    motif: 'priestess',
    keywords: ['intuition', 'mystery', 'inner knowing', 'silence'],
    upright: 'Deep receptive wisdom, dreams, and hidden truths. Wait and listen beneath the surface noise before acting.',
    reversed: 'Ignoring your gut, superficiality, secrets coming out awkwardly, or emotional withdrawal.',
    cabbala: 'Gimel ("Camel") crosses the Abyss from Kether directly to Beauty (Tiphareth), carrying memory and reflection across the veil.',
    astrology: 'The Moon: tides of the unconscious, receptivity, cyclical rhythm, and nocturnal vision.',
    advice: 'Pause external action and let the answer emerge through stillness, dreams, or quiet observation.',
    shadow: 'Passivity mistaken for wisdom; hoarding secrets to feel superior.'
  },
  {
    id: 'major_3', num: 3, numeral: 'III', name: 'The Empress', arcana: 'major', suit: 'major', element: 'Earth',
    zodiac: 'Venus', planet: 'Venus', hebrew: 'ד Daleth (Door)', path: '14th Path: Chokmah → Binah', world: 'Briah',
    motif: 'empress',
    keywords: ['abundance', 'creativity', 'nurture', 'sensuality'],
    upright: 'Fertile growth, beauty, embodiment, and creative gestation. Nurturing projects, relationships, and the senses.',
    reversed: 'Creative block, smothering care, neglecting your body, or scarcity mindset.',
    cabbala: 'Daleth ("Door") joins Father (Chokmah) and Mother (Binah) at the top of the Tree—the luminous womb of all form.',
    astrology: 'Venus: harmony, attraction, artistic fertility, pleasure, and earthly abundance.',
    advice: 'Feed what you want to grow—create with pleasure, rest in nature, and honor physical needs.',
    shadow: 'Overindulgence, possessiveness, or losing boundaries while nurturing others.'
  },
  {
    id: 'major_4', num: 4, numeral: 'IV', name: 'The Emperor', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Aries', planet: 'Mars (Aries)', hebrew: 'ה Heh (Window)', path: '15th Path: Chokmah → Tiphareth', world: 'Atziluth',
    motif: 'emperor',
    keywords: ['structure', 'authority', 'stability', 'protection'],
    upright: 'Order, strategic leadership, clear boundaries, and building lasting foundations through discipline.',
    reversed: 'Rigidity, control issues, tyranny, or lack of structure and follow-through.',
    cabbala: 'Heh ("Window") brings the organizing vision of Chokmah down into the solar center (Tiphareth) as law and architecture.',
    astrology: 'Aries: pioneering initiative, cardinal fire, decisive command, and protective strength.',
    advice: 'Set firm boundaries, organize the chaos, and take ownership of the outcome.',
    shadow: 'Domination, emotional armor, or mistaking stubbornness for strength.'
  },
  {
    id: 'major_5', num: 5, numeral: 'V', name: 'The Hierophant', arcana: 'major', suit: 'major', element: 'Earth',
    zodiac: 'Taurus', planet: 'Venus (Taurus)', hebrew: 'ו Vav (Nail)', path: '16th Path: Chokmah → Chesed', world: 'Assiah',
    motif: 'hierophant',
    keywords: ['tradition', 'mentorship', 'lineage', 'study'],
    upright: 'Sacred instruction, shared values, initiation into a craft or tradition, and learning from proven wisdom.',
    reversed: 'Dogma, rebellion against stale rules, unconventional path, or hollow ritual.',
    cabbala: 'Vav ("Nail/Hook") binds Wisdom (Chokmah) to Mercy (Chesed)—transmitting spiritual principle into living teaching.',
    astrology: 'Taurus: enduring form, preserved heritage, steady devotion, and embodied truth.',
    advice: 'Seek a genuine teacher, study the fundamentals, or honor the vows that actually serve your growth.',
    shadow: 'Conformity out of fear; Gatekeeping or confusing form with spirit.'
  },
  {
    id: 'major_6', num: 6, numeral: 'VI', name: 'The Lovers', arcana: 'major', suit: 'major', element: 'Air',
    zodiac: 'Gemini', planet: 'Mercury (Gemini)', hebrew: 'ז Zain (Sword)', path: '17th Path: Binah → Tiphareth', world: 'Yetzirah',
    motif: 'lovers',
    keywords: ['union', 'choice', 'alignment', 'attraction'],
    upright: 'Heartfelt choice, deep resonance, and integration of opposites. Aligning actions with your true values.',
    reversed: 'Disharmony, indecision, avoidance of commitment, or values out of alignment.',
    cabbala: 'Zain ("Sword") discriminates and unites Understanding (Binah) with Beauty (Tiphareth)—love born from conscious choice.',
    astrology: 'Gemini: duality, mirroring, dialogue, and the synthesis of complementary poles.',
    advice: 'Choose what aligns with your whole heart rather than splitting yourself to please everyone.',
    shadow: 'Romanticizing indecision or projecting your missing half onto someone else.'
  },
  {
    id: 'major_7', num: 7, numeral: 'VII', name: 'The Chariot', arcana: 'major', suit: 'major', element: 'Water',
    zodiac: 'Cancer', planet: 'Moon (Cancer)', hebrew: 'ח Cheth (Fence)', path: '18th Path: Binah → Geburah', world: 'Briah',
    motif: 'chariot',
    keywords: ['momentum', 'victory', 'self-mastery', 'direction'],
    upright: 'Triumphed willpower through holding opposing forces in balance. Focused forward motion and determination.',
    reversed: 'Loss of direction, scattered drive, aggression, or spinning wheels without traction.',
    cabbala: 'Cheth ("Enclosure/Chariot") channels Understanding (Binah) into Strength/Severity (Geburah)—the armored soul moving in purpose.',
    astrology: 'Cancer: protective shell around a sensitive core; emotional fuel harnessed into unstoppable drive.',
    advice: 'Pick one direction, hold both reins firmly, and move forward without letting doubt steer.',
    shadow: 'Forcing victory at the cost of empathy; running away through constant motion.'
  },
  {
    id: 'major_8', num: 8, numeral: 'VIII', name: 'Strength', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Leo', planet: 'Sun (Leo)', hebrew: 'ט Teth (Serpent)', path: '19th Path: Chesed → Geburah', world: 'Atziluth',
    motif: 'strength',
    keywords: ['courage', 'compassion', 'taming', 'inner fire'],
    upright: 'Quiet, heart-led fortitude. Mastering raw instinct through gentleness, patience, and self-acceptance.',
    reversed: 'Self-doubt, exhaustion, reactive anger, or feeling overwhelmed by inner impulses.',
    cabbala: 'Teth ("Serpent") balances Mercy (Chesed) and Severity (Geburah) horizontally—vitality harmonized by love.',
    astrology: 'Leo: radiant solar heart, dignity, creative courage, and the noble lion.',
    advice: 'Meet fear or intensity with steady warmth rather than brute force.',
    shadow: 'Suppressing passion until it erupts, or needing constant applause for your bravery.'
  },
  {
    id: 'major_9', num: 9, numeral: 'IX', name: 'The Hermit', arcana: 'major', suit: 'major', element: 'Earth',
    zodiac: 'Virgo', planet: 'Mercury (Virgo)', hebrew: 'י Yod (Hand)', path: '20th Path: Chesed → Tiphareth', world: 'Assiah',
    motif: 'hermit',
    keywords: ['solitude', 'guidance', 'discernment', 'inner lamp'],
    upright: 'Intentional withdrawal to find your own truth. Quiet reflection, maturity, and lighting the path one step ahead.',
    reversed: 'Isolation, loneliness, refusing counsel, or avoiding necessary reflection.',
    cabbala: 'Yod ("Hand/Seed") is the primal spark from which all Hebrew letters are drawn, guiding Mercy (Chesed) to Tiphareth.',
    astrology: 'Virgo: careful refinement, integrity, practical wisdom, and devoted inner work.',
    advice: 'Step back from the crowd for a while and listen to the quiet voice of experience.',
    shadow: 'Hiding behind detachment or judging others from the mountaintop.'
  },
  {
    id: 'major_10', num: 10, numeral: 'X', name: 'Wheel of Fortune', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Jupiter', planet: 'Jupiter', hebrew: 'כ Kaph (Palm)', path: '21st Path: Chesed → Netzach', world: 'Atziluth',
    motif: 'wheel',
    keywords: ['cycles', 'turning point', 'destiny', 'synchronicity'],
    upright: 'A decisive shift in fortune and timing. What goes around turns again—adaptability brings opportunity.',
    reversed: 'Resistance to change, feeling stuck in a loop, or unexpected delays.',
    cabbala: 'Kaph ("Open Palm") connects Mercy (Chesed) to Victory/Desire (Netzach)—receiving the turning of cosmic law.',
    astrology: 'Jupiter: expansion, luck, larger cycles of growth, and providential timing.',
    advice: 'Stay centered at the hub while the outer wheel turns; ride the wave rather than clinging.',
    shadow: 'Fatalism ("nothing I do matters") or chasing highs while fearing every dip.'
  },
  {
    id: 'major_11', num: 11, numeral: 'XI', name: 'Justice', arcana: 'major', suit: 'major', element: 'Air',
    zodiac: 'Libra', planet: 'Venus (Libra)', hebrew: 'ל Lamed (Ox-Goad)', path: '22nd Path: Geburah → Tiphareth', world: 'Yetzirah',
    motif: 'justice',
    keywords: ['truth', 'balance', 'accountability', 'cause & effect'],
    upright: 'Clear-eyed fairness, legal or ethical resolution, and reaping exact consequences of past choices.',
    reversed: 'Unfairness, avoiding responsibility, bias, or an unresolved imbalance.',
    cabbala: 'Lamed ("Ox-Goad/Teaching") links Severity (Geburah) to Beauty (Tiphareth)—equilibrating action with truth.',
    astrology: 'Libra: scales of equilibrium, objective proportion, contracts, and relational fairness.',
    advice: 'Be radically honest with yourself and others; weigh facts without distortion.',
    shadow: 'Harsh self-judgment, perfectionism, or keeping score out of resentment.'
  },
  {
    id: 'major_12', num: 12, numeral: 'XII', name: 'The Hanged Man', arcana: 'major', suit: 'major', element: 'Water',
    zodiac: 'Neptune (Water)', planet: 'Neptune', hebrew: 'מ Mem (Water)', path: '23rd Path: Geburah → Hod', world: 'Briah',
    motif: 'hanged',
    keywords: ['surrender', 'new perspective', 'pause', 'sacrifice'],
    upright: 'Voluntary stillness that flips your worldview upside down. Letting go of control reveals hidden insight.',
    reversed: 'Stalling, martyrdom, pointless delay, or resisting a needed shift in perspective.',
    cabbala: 'Mem ("Water") is one of the three Mother letters, linking Geburah to Splendor (Hod)—reflecting reality upside down to reveal spirit.',
    astrology: 'Neptune / Elemental Water: dissolution of ego agendas, mystic suspension, and compassionate release.',
    advice: 'Stop pushing for a moment and look at the situation from the exact opposite angle.',
    shadow: 'Playing the victim or staying stuck to avoid making a decision.'
  },
  {
    id: 'major_13', num: 13, numeral: 'XIII', name: 'Death', arcana: 'major', suit: 'major', element: 'Water',
    zodiac: 'Scorpio', planet: 'Pluto / Mars (Scorpio)', hebrew: 'נ Nun (Fish)', path: '24th Path: Tiphareth → Netzach', world: 'Briah',
    motif: 'death',
    keywords: ['transformation', 'ending', 'rebirth', 'release'],
    upright: 'A clean, irreversible ending that clears space for new life. Shedding what has already outlived its season.',
    reversed: 'Clinging to the past, fear of change, prolonged stagnation, or half-hearted goodbyes.',
    cabbala: 'Nun ("Fish") swims through the dark waters between Beauty (Tiphareth) and Endurance (Netzach)—putrefaction leading to renewal.',
    astrology: 'Scorpio: deep alchemy, shedding skin, underworld truth, and regenerative power.',
    advice: 'Let the old chapter close cleanly so the sunrise behind it can actually begin.',
    shadow: 'Numbing out or clinging to dead structures out of fear of the void.'
  },
  {
    id: 'major_14', num: 14, numeral: 'XIV', name: 'Temperance', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Sagittarius', planet: 'Jupiter (Sagittarius)', hebrew: 'ס Samekh (Prop)', path: '25th Path: Tiphareth → Yesod', world: 'Atziluth',
    motif: 'temperance',
    keywords: ['alchemy', 'moderation', 'integration', 'patience'],
    upright: 'Harmonious blending of opposites into a middle way. Healing, steady pacing, and quiet spiritual synthesis.',
    reversed: 'Imbalance, extremes, impatience, or clashing elements failing to mix.',
    cabbala: 'Samekh ("Tent-Prop/Support") runs straight up the Middle Pillar from Foundation (Yesod) to Tiphareth—the testing and tempering of the soul.',
    astrology: 'Sagittarius: the alchemical arrow uniting earth and sky, meaning-making, and expansive synthesis.',
    advice: 'Slow down and blend the extremes rather than choosing all-or-nothing.',
    shadow: 'Lukewarm compromise or avoiding necessary intensity.'
  },
  {
    id: 'major_15', num: 15, numeral: 'XV', name: 'The Devil', arcana: 'major', suit: 'major', element: 'Earth',
    zodiac: 'Capricorn', planet: 'Saturn (Capricorn)', hebrew: 'ע Ayin (Eye)', path: '26th Path: Tiphareth → Hod', world: 'Assiah',
    motif: 'devil',
    keywords: ['shadow', 'attachment', 'desire', 'illusion'],
    upright: 'Confronting unhealthy attachments, compulsions, or limiting beliefs. Notice how loose the chains actually are.',
    reversed: 'Breaking free, reclaiming power, seeing through a temptation, or facing buried shame.',
    cabbala: 'Ayin ("Eye") connects Tiphareth to Hod—how perception can be tricked by material appearances or liberated through humor and honesty.',
    astrology: 'Capricorn: ambition, material gravity, instinctual drive, and Saturnian testing.',
    advice: 'Name the habit, fear, or bargain keeping you bound—awareness loosens the chain immediately.',
    shadow: 'Blaming external forces for chains you keep fastened yourself.'
  },
  {
    id: 'major_16', num: 16, numeral: 'XVI', name: 'The Tower', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Mars', planet: 'Mars', hebrew: 'פ Peh (Mouth)', path: '27th Path: Netzach → Hod', world: 'Atziluth',
    motif: 'tower',
    keywords: ['upheaval', 'revelation', 'collapse', 'liberation'],
    upright: 'Sudden breakthrough or collapse of false structures. Lightning clears away illusions so truth can stand.',
    reversed: 'Delaying the inevitable, internalizing shock, or narrowly averting a crisis.',
    cabbala: 'Peh ("Mouth") bridges Netzach and Hod—the spoken thunderbolt that shatters rigid mental towers built on pride.',
    astrology: 'Mars: sudden rupture, electric release, surgical truth, and fierce awakening.',
    advice: 'Do not prop up walls that are already crumbling; let truth clear the air.',
    shadow: 'Creating drama just to feel alive, or resisting a liberating collapse.'
  },
  {
    id: 'major_17', num: 17, numeral: 'XVII', name: 'The Star', arcana: 'major', suit: 'major', element: 'Air',
    zodiac: 'Aquarius', planet: 'Uranus / Saturn (Aquarius)', hebrew: 'צ Tzaddi (Fish-Hook)', path: '28th Path: Netzach → Yesod', world: 'Yetzirah',
    motif: 'star',
    keywords: ['hope', 'renewal', 'clarity', 'inspiration'],
    upright: 'Calm after the storm. Deep healing, authenticity, generosity, and quiet faith in the future.',
    reversed: 'Discouragement, disconnection from inspiration, or cynicism.',
    cabbala: 'Tzaddi connects Netzach to Yesod—pouring living waters of inspiration from the stars into the subconscious foundation.',
    astrology: 'Aquarius: the Water-Bearer, universal perspective, originality, and serene idealism.',
    advice: 'Give freely from your authentic self and trust the slow, steady healing underway.',
    shadow: 'Detached escapism or waiting passively for a miracle without grounding it.'
  },
  {
    id: 'major_18', num: 18, numeral: 'XVIII', name: 'The Moon', arcana: 'major', suit: 'major', element: 'Water',
    zodiac: 'Pisces', planet: 'Neptune / Jupiter (Pisces)', hebrew: 'ק Qoph (Back of Head)', path: '29th Path: Netzach → Malkuth', world: 'Briah',
    motif: 'moon',
    keywords: ['dreams', 'uncertainty', 'intuition', 'subconscious'],
    upright: 'Walking through twilight where shadows look larger than they are. Vivid dreams, deep psyche, and trusting inner radar.',
    reversed: 'Confusion lifting, illusions exposed, or anxiety distorting reality.',
    cabbala: 'Qoph connects Netzach to Malkuth—the evolutionary ascent from primal instinct through dreamscapes into waking consciousness.',
    astrology: 'Pisces: oceanic imagination, porous boundaries, mysticism, and emotional depth.',
    advice: 'Stay on the path one step at a time without believing every fear in the dark.',
    shadow: 'Self-deception, paranoia, or getting lost in projection.'
  },
  {
    id: 'major_19', num: 19, numeral: 'XIX', name: 'The Sun', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Sun', planet: 'Sun', hebrew: 'ר Resh (Head)', path: '30th Path: Hod → Yesod', world: 'Atziluth',
    motif: 'sun',
    keywords: ['joy', 'vitality', 'clarity', 'success'],
    upright: 'Warmth, visibility, honest joy, and flourishing life force. Everything comes into clear daylight.',
    reversed: 'Temporary cloudiness, burnout, ego inflation, or muted enthusiasm.',
    cabbala: 'Resh ("Head") illuminates Yesod from Hod—the conscious mind flooded with unclouded solar radiance.',
    astrology: 'The Sun: life force, radiant confidence, playfulness, and unmistakable clarity.',
    advice: 'Step into the light, celebrate what is working, and share your warmth openly.',
    shadow: 'Burnout from overexposure or needing to be the center of every room.'
  },
  {
    id: 'major_20', num: 20, numeral: 'XX', name: 'Judgement', arcana: 'major', suit: 'major', element: 'Fire',
    zodiac: 'Pluto (Fire)', planet: 'Pluto', hebrew: 'ש Shin (Tooth)', path: '31st Path: Hod → Malkuth', world: 'Atziluth',
    motif: 'judgement',
    keywords: ['awakening', 'calling', 'absolution', 'reckoning'],
    upright: 'Hearing your true calling and rising into a larger version of yourself. Forgiving the past and answering the trumpet.',
    reversed: 'Self-criticism, ignoring a clear inner call, or fear of being seen.',
    cabbala: 'Shin ("Tooth/Flame") is the Mother letter of Fire linking Hod to Malkuth—spiritual awakening descending into earthly life.',
    astrology: 'Pluto / Elemental Fire: resurrection, irrevocable renewal, and deep soul reckoning.',
    advice: 'Release guilt over who you used to be and answer what is calling you forward now.',
    shadow: 'Harsh self-condemnation or judging others while ignoring your own summons.'
  },
  {
    id: 'major_21', num: 21, numeral: 'XXI', name: 'The World', arcana: 'major', suit: 'major', element: 'Earth',
    zodiac: 'Saturn', planet: 'Saturn', hebrew: 'ת Tav (Cross)', path: '32nd Path: Yesod → Malkuth', world: 'Assiah',
    motif: 'world',
    keywords: ['completion', 'wholeness', 'integration', 'mastery'],
    upright: 'A major cycle completes in harmony. Integration of all four elements, belonging, and readiness for the next octave.',
    reversed: 'Unfinished business, reluctance to celebrate closure, or a missing final piece.',
    cabbala: 'Tav ("Cross/Mark") is the final path from Yesod to Malkuth—cosmic wholeness realized in the physical world.',
    astrology: 'Saturn: earned mastery, durable form, cosmic rhythm, and fulfilled responsibility.',
    advice: 'Honor what you have completed and integrate the lesson before starting the next spiral.',
    shadow: 'Never feeling "done enough" to enjoy the harvest.'
  }
];

// Minor Arcana generator with exact Golden Dawn / Thoth Decanates & Sephirotic attributions
(function () {
  const SUITS = {
    wands: {
      name: 'Wands', element: 'Fire', world: 'Atziluth (Archetypal Fire)',
      ace: ['Root of the Powers of Fire', 'creative spark, passion, initiative, raw inspiration', 'hesitation, burnout, scattered drive', 'Ignite the project now; follow what genuinely excites you.', 'Impulse without stamina.'],
      court: {
        Page:  ['Earth of Fire', 'enthusiastic messenger, fresh creative news, playful curiosity', 'restless distraction, ungrounded hype', 'Explore with beginner’s fire.', 'All talk, no follow-through.'],
        Knight:['Fire of Fire', 'bold action, adventure, fearless momentum, rapid change', 'impulsiveness, recklessness, impatience', 'Charge ahead decisively.', 'Burning bridges out of impatience.'],
        Queen: ['Water of Fire', 'charisma, warmth, confident magnetism, creative leadership', 'jealousy, overbearing drama, self-doubt', 'Lead with radiant confidence.', 'Demanding attention instead of inspiring it.'],
        King:  ['Air of Fire', 'visionary leader, bold entrepreneur, inspiring mastery', 'arrogance, dogmatism, impatience', 'Hold the big vision and rally others.', 'Dictatorial pride.']
      }
    },
    cups: {
      name: 'Cups', element: 'Water', world: 'Briah (Creative Water)',
      ace: ['Root of the Powers of Water', 'emotional renewal, love, intuition, open heart', 'emotional blockage, guardedness, drained heart', 'Open to connection and let feeling flow.', 'Repressing vulnerability.'],
      court: {
        Page:  ['Earth of Water', 'gentle intuition, poetic message, tender curiosity', 'emotional immaturity, escapism', 'Listen to subtle feelings and dreams.', 'Over-sensitivity or daydreaming.'],
        Knight:['Fire of Water', 'romantic pursuit, idealism, heartfelt invitation', 'moodiness, unrealistic fantasy', 'Follow what moves your heart with grace.', 'Falling in love with an illusion.'],
        Queen: ['Water of Water', 'deep empathy, psychic receptivity, compassionate calm', 'absorption of others’ moods, martyrdom', 'Trust your emotional radar while keeping boundaries.', 'Drowning in someone else’s tide.'],
        King:  ['Air of Water', 'emotional maturity, wise counsel, calm diplomacy', 'suppressed emotion, manipulation', 'Stay steady in turbulent feelings.', 'Detached control masquerading as calm.']
      }
    },
    swords: {
      name: 'Swords', element: 'Air', world: 'Yetzirah (Formative Air)',
      ace: ['Root of the Powers of Air', 'mental breakthrough, sharp clarity, decisive truth', 'confusion, harsh words, clouded judgment', 'Cut through ambiguity with honest clarity.', 'Using truth as a weapon.'],
      court: {
        Page:  ['Earth of Air', 'alert curiosity, sharp observation, learning, vigilance', 'gossip, scattered anxiety, defensiveness', 'Ask sharp questions and verify facts.', 'Suspicion without evidence.'],
        Knight:['Fire of Air', 'swift intellect, fearless debate, charging into truth', 'rash words, tunnel vision, combativeness', 'Act swiftly once the truth is clear.', 'Winning the argument while losing the room.'],
        Queen: ['Water of Air', 'clear boundaries, perceptive wit, independent discernment', 'bitterness, coldness, over-criticism', 'Speak cleanly and honor your boundaries.', 'Ice-cold detachment.'],
        King:  ['Air of Air', 'objective authority, strategic logic, impartial justice', 'cynicism, rigid judgment, mental tyranny', 'Think strategically and decide with fairness.', 'Cold intellect divorced from heart.']
      }
    },
    pentacles: {
      name: 'Pentacles', element: 'Earth', world: 'Assiah (Material Earth)',
      ace: ['Root of the Powers of Earth', 'tangible opportunity, prosperity, health, grounded seed', 'missed chance, financial hesitation, lack of grounding', 'Plant something concrete and tend it steadily.', 'Hoarding or neglecting physical reality.'],
      court: {
        Page:  ['Earth of Earth', 'diligent student, practical skill, steady apprenticeship', 'procrastination, short-sightedness', 'Commit to patient, hands-on learning.', 'Obsessing over tiny details.'],
        Knight:['Fire of Earth', 'methodical reliability, steady craft, unwavering endurance', 'stubbornness, boredom, stagnation', 'Keep showing up—consistency wins.', 'Refusing to adapt when the terrain shifts.'],
        Queen: ['Water of Earth', 'warm abundance, practical care, domestic & bodily ease', 'neglecting self-care, overworking', 'Create comfort and tend your material garden.', 'Worrying endlessly about security.'],
        King:  ['Air of Earth', 'mastery of craft, financial stewardship, durable wealth', 'greed, stubborn materialism, workaholism', 'Build for the long term with quiet competence.', 'Measuring worth solely in possessions.']
      }
    }
  };

  const SEPHIROTH = {
    1: 'Kether (Crown)', 2: 'Chokmah (Wisdom)', 3: 'Binah (Understanding)',
    4: 'Chesed (Mercy)', 5: 'Geburah (Severity)', 6: 'Tiphareth (Beauty)',
    7: 'Netzach (Victory)', 8: 'Hod (Splendor)', 9: 'Yesod (Foundation)', 10: 'Malkuth (Kingdom)'
  };

  // Golden Dawn Decanates: [zodiac, planet, title, upright, reversed, advice, shadow]
  const PIPS = {
    wands: {
      2:  ['Aries (1st Decan)', 'Mars in Aries', 'Dominion', 'Bold planning, personal power, surveying horizons before launching.', 'Fear of stepping out, over-planning, or control struggles.', 'Choose your direction and claim your territory.', 'Waiting forever for certainty.'],
      3:  ['Aries (2nd Decan)', 'Sun in Aries', 'Virtue', 'Expansion, ships coming in, early momentum paying off.', 'Delays, playing small, or lack of foresight.', 'Think bigger and collaborate across distances.', 'Impatience before the harvest arrives.'],
      4:  ['Aries (3rd Decan)', 'Venus in Aries', 'Completion', 'Celebration, homecoming, stable milestone achieved.', 'Unsettled home life, postponed celebration, tension.', 'Pause to celebrate what you have built.', 'Resting too soon or ignoring cracks in the foundation.'],
      5:  ['Leo (1st Decan)', 'Saturn in Leo', 'Strife', 'Healthy competition, sparring ideas, creative friction.', 'Avoiding conflict, chaotic ego clashes, burnout.', 'Channel friction into sharpening your craft.', 'Fighting to win rather than to learn.'],
      6:  ['Leo (2nd Decan)', 'Jupiter in Leo', 'Victory', 'Public recognition, earned triumph, confident leadership.', 'Ego fall, delayed recognition, seeking hollow validation.', 'Accept praise gracefully and share credit.', 'Letting pride make you fragile.'],
      7:  ['Leo (3rd Decan)', 'Mars in Leo', 'Valour', 'Standing your ground against pressure, courage under fire.', 'Exhaustion, giving up too easily, paranoia.', 'Hold your high ground without unnecessary aggression.', 'Seeing every challenge as an attack.'],
      8:  ['Sagittarius (1st Decan)', 'Mercury in Sagittarius', 'Swiftness', 'Rapid movement, clear messages arriving, aligned momentum.', 'Chaos, miscommunication, rushed mistakes.', 'Move while the window is wide open.', 'Mistaking speed for progress.'],
      9:  ['Sagittarius (2nd Decan)', 'Moon in Sagittarius', 'Strength', 'Resilience, final stretch endurance, wise vigilance.', 'Burnout, defensiveness, refusing help.', 'Rest your armor; you are closer than you think.', 'Fighting yesterday’s battles today.'],
      10: ['Sagittarius (3rd Decan)', 'Saturn in Sagittarius', 'Oppression', 'Heavy responsibility, carrying too much alone near the finish.', 'Collapse under burden, delegating poorly, martyr complex.', 'Put down what isn’t yours to carry.', 'Equating exhaustion with worthiness.']
    },
    cups: {
      2:  ['Cancer (1st Decan)', 'Venus in Cancer', 'Love', 'Mutual attraction, harmonious partnership, heartfelt truce.', 'Misalignment, broken trust, codependency.', 'Meet the other person openly as an equal.', 'Losing yourself to keep the peace.'],
      3:  ['Cancer (2nd Decan)', 'Mercury in Cancer', 'Abundance', 'Friendship, joyful celebration, creative community.', 'Gossip, overindulgence, feeling left out.', 'Gather with people who genuinely nourish you.', 'Shallow socializing to avoid solitude.'],
      4:  ['Cancer (3rd Decan)', 'Moon in Cancer', 'Luxury', 'Apathy, contemplation, overlooking the cup being offered.', 'Sudden awakening, boredom lifting, new interest.', 'Look up from disappointment and notice fresh options.', 'Sulking while opportunity waits nearby.'],
      5:  ['Scorpio (1st Decan)', 'Mars in Scorpio', 'Disappointment', 'Grief over spilled cups—while two full cups still stand behind you.', 'Acceptance, healing, turning toward what remains.', 'Honor the loss, then turn around to see what survived.', 'Defining your whole life by one regret.'],
      6:  ['Scorpio (2nd Decan)', 'Sun in Scorpio', 'Pleasure', 'Nostalgia, innocence, kindness from the past, simple joy.', 'Living in the past, rose-tinted memory, stagnation.', 'Bring childlike warmth into the present without retreating.', 'Using nostalgia to escape today.'],
      7:  ['Scorpio (3rd Decan)', 'Venus in Scorpio', 'Debauch', 'Many alluring options, daydreaming, temptation vs. discernment.', 'Clarity returning, decisive choice, disillusionment.', 'Pick one real chalice instead of chasing seven mirages.', 'Endless fantasizing without choosing.'],
      8:  ['Pisces (1st Decan)', 'Saturn in Pisces', 'Indolence', 'Walking away from something that no longer fulfills you.', 'Fear of leaving, drifting aimlessly, returning prematurely.', 'Trust your quiet urge to seek deeper meaning.', 'Abandoning things before giving them honest effort.'],
      9:  ['Pisces (2nd Decan)', 'Jupiter in Pisces', 'Happiness', 'Emotional fulfillment, gratitude, wish coming true.', 'Smugness, hollow pleasure, unfulfilled craving.', 'Savor this moment of genuine contentment.', 'Mistaking comfort for purpose.'],
      10: ['Pisces (3rd Decan)', 'Mars in Pisces', 'Satiety', 'Lasting emotional harmony, family/community peace, full rainbow.', 'Family friction, ideals clashing with reality.', 'Invest in the relationships that feel like home.', 'Expecting perfection instead of living connection.']
    },
    swords: {
      2:  ['Libra (1st Decan)', 'Moon in Libra', 'Peace', 'Stalemate, blindfolded truce, avoiding a tough decision.', 'Truth breaking through, decision made, overwhelm.', 'Remove the blindfold and face the choice calmly.', 'Mistaking avoidance for peace.'],
      3:  ['Libra (2nd Decan)', 'Saturn in Libra', 'Sorrow', 'Heartbreak, sharp truth, necessary grief clearing the air.', 'Recovery, forgiveness, suppressing pain.', 'Feel the cut cleanly so it can heal without festering.', 'Rehearsing old wounds endlessly.'],
      4:  ['Libra (3rd Decan)', 'Jupiter in Libra', 'Truce', 'Rest, mental recovery, sanctuary before the next step.', 'Restlessness, burnout, refusing to pause.', 'Take deliberate quiet time to restore your mind.', 'Mistaking numbness for rest.'],
      5:  ['Aquarius (1st Decan)', 'Venus in Aquarius', 'Defeat', 'Hollow victory, ego battles, walking away from toxicity.', 'Reconciliation, cutting losses, humbled perspective.', 'Ask whether winning this fight is worth the cost.', 'Scorched-earth pride.'],
      6:  ['Aquarius (2nd Decan)', 'Mercury in Aquarius', 'Science', 'Transition to calmer waters, mental healing, moving on.', 'Unfinished baggage, resisting transition, choppy crossing.', 'Take what you learned and leave the rest on the shore.', 'Carrying old storms into new waters.'],
      7:  ['Aquarius (3rd Decan)', 'Moon in Aquarius', 'Futility', 'Strategy, stealth, or self-deception and cutting corners.', 'Confession, exposed trickery, rethinking tactics.', 'Be clever—but don’t outsmart your own integrity.', 'Sneaking around when honesty would be simpler.'],
      8:  ['Gemini (1st Decan)', 'Jupiter in Gemini', 'Interference', 'Feeling trapped by limiting thoughts; the binds are looser than they seem.', 'Self-liberation, new clarity, stepping out of victimhood.', 'Question the story telling you that you have no options.', 'Waiting for someone else to untie you.'],
      9:  ['Gemini (2nd Decan)', 'Mars in Gemini', 'Cruelty', '3 AM anxiety, worst-case rumination, mental torment.', 'Dawn breaking, sharing the burden, perspective returning.', 'Separate real problems from midnight catastrophizing.', 'Torturing yourself with imagined futures.'],
      10: ['Gemini (3rd Decan)', 'Sun in Gemini', 'Ruin', 'Rock bottom of a mental cycle—the darkest hour right before dawn.', 'Slow recovery, refusing to let an ending become permanent.', 'Accept that this cycle is truly over and watch the horizon.', 'Dramatizing pain instead of letting it end.']
    },
    pentacles: {
      2:  ['Capricorn (1st Decan)', 'Jupiter in Capricorn', 'Change', 'Juggling priorities with flexibility and rhythm.', 'Overcommitment, dropping balls, financial wobble.', 'Keep moving with rhythm and simplify where needed.', 'Busyness disguised as balance.'],
      3:  ['Capricorn (2nd Decan)', 'Mars in Capricorn', 'Works', 'Craftsmanship, teamwork, building something respected.', 'Shoddy work, ego friction in teams, lack of recognition.', 'Focus on quality and listen to skilled collaborators.', 'Cutting corners when nobody is watching.'],
      4:  ['Capricorn (3rd Decan)', 'Sun in Capricorn', 'Power', 'Security, saving resources, holding tightly to control.', 'Generosity, letting go, fear of loss.', 'Protect your stability without locking out life.', 'Scarcity fear turning security into a cage.'],
      5:  ['Taurus (1st Decan)', 'Mercury in Taurus', 'Worry', 'Hardship, feeling left out in the cold—while warm shelter is right beside you.', 'Recovery, accepting help, winter thawing.', 'Ask for support and notice the open door beside you.', 'Pride keeping you outside in the snow.'],
      6:  ['Taurus (2nd Decan)', 'Moon in Taurus', 'Success', 'Fair exchange, generosity, balanced giving and receiving.', 'Strings attached, debt imbalance, unequal power.', 'Give and receive cleanly without hidden scorecards.', 'Buying loyalty or refusing to receive.'],
      7:  ['Taurus (3rd Decan)', 'Saturn in Taurus', 'Failure (Unfulfilled)', 'Patient assessment, waiting for slow roots to bear fruit.', 'Impatience, wasted effort, pivoting too late.', 'Evaluate what is actually growing before investing more.', 'Expecting overnight harvests from slow seeds.'],
      8:  ['Virgo (1st Decan)', 'Sun in Virgo', 'Prudence', 'Focused apprenticeship, steady daily practice, mastery.', 'Perfectionism, tedium, sloppy shortcuts.', 'Fall in love with the daily repetition of your craft.', 'Grinding without checking direction.'],
      9:  ['Virgo (2nd Decan)', 'Venus in Virgo', 'Gain', 'Self-sufficiency, refined abundance, enjoying earned fruits.', 'Overwork, isolation, living beyond means.', 'Enjoy the garden you cultivated through discipline.', 'Guilt about resting in what you earned.'],
      10: ['Virgo (3rd Decan)', 'Mercury in Virgo', 'Wealth', 'Generational legacy, enduring home, wealth in every sense.', 'Family disputes over money, rigid tradition.', 'Build something that nourishes beyond your own moment.', 'Mistaking inheritance for personal aliveness.']
    }
  };

  const ROMAN = { 1: 'Ace', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII', 8: 'VIII', 9: 'IX', 10: 'X' };
  const minors = [];

  Object.entries(SUITS).forEach(([suitKey, s]) => {
    // Ace
    const [aTitle, aUp, aRev, aAdv, aShad] = s.ace;
    minors.push({
      id: `${suitKey}_1`, num: 1, numeral: 'Ace', name: `Ace of ${s.name}`,
      arcana: 'minor', suit: suitKey, element: s.element,
      zodiac: `Root of ${s.element}`, planet: s.element,
      hebrew: 'Kether (Crown)', path: `1st Sephirah: ${SEPHIROTH[1]}`, world: s.world,
      motif: `${suitKey}_1`,
      keywords: [s.element.toLowerCase(), 'seed', 'origin', aTitle.toLowerCase()],
      upright: `${aTitle}: ${aUp}.`,
      reversed: aRev,
      cabbala: `Kether in ${s.world} — the undivided seed of ${s.element} before it branches into form.`,
      astrology: `Pure ${s.element} element: governs the four quadrants of the zodiacal wheel.`,
      advice: aAdv,
      shadow: aShad
    });

    // Pips 2-10
    for (let n = 2; n <= 10; n++) {
      const [decan, planetInSign, gdTitle, up, rev, adv, shad] = PIPS[suitKey][n];
      minors.push({
        id: `${suitKey}_${n}`, num: n, numeral: ROMAN[n], name: `${n} of ${s.name}`,
        arcana: 'minor', suit: suitKey, element: s.element,
        zodiac: decan, planet: planetInSign,
        hebrew: SEPHIROTH[n], path: `${n}th Sephirah: ${SEPHIROTH[n]}`, world: s.world,
        motif: `${suitKey}_${n}`,
        keywords: [gdTitle.toLowerCase(), s.element.toLowerCase(), planetInSign.toLowerCase()],
        upright: `${gdTitle}: ${up}`,
        reversed: rev,
        cabbala: `${SEPHIROTH[n]} in ${s.world}. Expresses number ${n}'s Sephirotic quality through ${s.element}.`,
        astrology: `${planetInSign} (${decan}) — colors the card with ${gdTitle.toLowerCase()}.`,
        advice: adv,
        shadow: shad
      });
    }

    // Court cards
    ['Page', 'Knight', 'Queen', 'King'].forEach((rank, idx) => {
      const [subElem, up, rev, adv, shad] = s.court[rank];
      minors.push({
        id: `${suitKey}_${rank.toLowerCase()}`, num: 11 + idx, numeral: rank[0], name: `${rank} of ${s.name}`,
        arcana: 'minor', suit: suitKey, element: s.element,
        zodiac: subElem, planet: subElem,
        hebrew: rank === 'King' ? 'Yod (Chokmah)' : rank === 'Queen' ? 'Heh (Binah)' : rank === 'Knight' ? 'Vav (Tiphareth)' : 'Heh final (Malkuth)',
        path: `Court of ${s.name}`, world: s.world,
        motif: `${suitKey}_${rank.toLowerCase()}`,
        keywords: [rank.toLowerCase(), subElem.toLowerCase(), s.element.toLowerCase()],
        upright: `${subElem}: ${up}.`,
        reversed: rev,
        cabbala: `Tetragrammaton (${rank === 'King' ? 'Yod' : rank === 'Queen' ? 'Heh' : rank === 'Knight' ? 'Vav' : 'Heh-final'}) in ${s.world} — ${subElem}.`,
        astrology: `${subElem}: blends the ${rank}'s temperament with ${s.element}.`,
        advice: adv,
        shadow: shad
      });
    });
  });

  window.TAROT_DECK = [...window.TAROT_MAJORS, ...minors];
})();
