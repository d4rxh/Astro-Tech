/**
 * ASTROVA v2.0 - Self-Contained Vedic Astrology, Numerology & AI Bundle
 * Zero external ES module imports for rock-solid Android WebView execution.
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. CHALDEAN & VEDIC PLANETARY DICTIONARIES
  // -------------------------------------------------------------------------
  const CHALDEAN_MAP = {
    A: 1, I: 1, J: 1, Q: 1, Y: 1,
    B: 2, K: 2, R: 2,
    C: 3, G: 3, L: 3, S: 3,
    D: 4, M: 4, T: 4,
    E: 5, H: 5, N: 5, X: 5,
    U: 6, V: 6, W: 6,
    O: 7, Z: 7,
    F: 8, P: 8
  };

  const PLANET_INFO = {
    1: { name: 'Sun (Surya)', lord: 'Surya Dev', color: ['Golden Yellow', 'Warm Saffron', 'Ruby'], days: ['Sunday'], friendly: [1, 2, 3, 5, 9], enemy: [8] },
    2: { name: 'Moon (Chandra)', lord: 'Chandra Dev', color: ['Pearl White', 'Ivory', 'Silver'], days: ['Monday'], friendly: [1, 2, 3, 5], enemy: [4, 8, 9] },
    3: { name: 'Jupiter (Guru)', lord: 'Brihaspati Dev', color: ['Turmeric Yellow', 'Saffron', 'Gold'], days: ['Thursday'], friendly: [1, 2, 3, 9], enemy: [6] },
    4: { name: 'Rahu (North Node)', lord: 'Rahu Dev', color: ['Slate Blue', 'Smoky Gray'], days: ['Saturday'], friendly: [1, 5, 6, 7], enemy: [2, 4, 8, 9] },
    5: { name: 'Mercury (Budh)', lord: 'Budh Dev', color: ['Emerald Green', 'Mint'], days: ['Wednesday'], friendly: [1, 2, 3, 5, 6], enemy: [] },
    6: { name: 'Venus (Shukra)', lord: 'Shukra Dev', color: ['Diamond White', 'Blush', 'Cream'], days: ['Friday'], friendly: [1, 5, 6, 7], enemy: [3] },
    7: { name: 'Ketu (South Node)', lord: 'Ketu Dev', color: ['Chalk White', 'Soft Amber'], days: ['Tuesday'], friendly: [1, 4, 5, 6], enemy: [2] },
    8: { name: 'Saturn (Shani)', lord: 'Shani Dev', color: ['Indigo', 'Charcoal', 'Navy'], days: ['Saturday'], friendly: [3, 5, 6], enemy: [1, 2, 4, 9] },
    9: { name: 'Mars (Mangal)', lord: 'Mangal Dev', color: ['Coral Red', 'Crimson'], days: ['Tuesday'], friendly: [1, 2, 3, 5], enemy: [2, 4, 8] }
  };

  const CHALDEAN_COMPOUND_MEANINGS = {
    10: { meaning: 'Wheel of Fortune. Signifies steady rise, public respect, and self-made honor.', type: 'Extremely Auspicious' },
    11: { meaning: 'Master Intuition. Strong spiritual insight; advises steady trust in close partnerships.', type: 'Favorable' },
    12: { meaning: 'The Sacrificed Crown. Service-driven strength; benefits from clear personal boundaries.', type: 'Neutral' },
    13: { meaning: 'The Phoenix. Major transformation, renewal, and quiet executive authority.', type: 'Favorable' },
    14: { meaning: 'The Alchemist. Strong financial flow through communication, trade, and adaptability.', type: 'Extremely Auspicious' },
    15: { meaning: 'The Magician. High personal magnetism, artistic grace, and material comfort.', type: 'Extremely Auspicious' },
    16: { meaning: 'The Shattered Citadel. Calls for humility, careful planning, and grounded choices.', type: 'Challenging' },
    17: { meaning: 'The Star of the Magi. Lasting reputation, serene wisdom, and enduring recognition.', type: 'Extremely Auspicious' },
    18: { meaning: 'Inner Refinement. Growth through discipline and careful discernment in alliances.', type: 'Challenging' },
    19: { meaning: 'The Prince of Heaven. High vitality, leadership triumph, and sustained fortune.', type: 'Extremely Auspicious' },
    20: { meaning: 'The Awakening. Renewal of stalled initiatives and clarity of long-term purpose.', type: 'Favorable' },
    21: { meaning: 'Crown of the Magi. Progressive elevation, broad reach, and lasting success.', type: 'Extremely Auspicious' },
    22: { meaning: 'The Master Builder. Visionary architecture realized through disciplined persistence.', type: 'Favorable' },
    23: { meaning: 'Royal Star of the Lion. Protection, institutional favor, and confident progress.', type: 'Extremely Auspicious' },
    24: { meaning: 'Golden Harmony. Favored with loyalty, refined taste, and supportive patrons.', type: 'Extremely Auspicious' },
    25: { meaning: 'Deep Wisdom. Strength gained through research, specialization, and patience.', type: 'Favorable' },
    26: { meaning: 'Calculated Enterprise. Demands conservative budgeting and vetted partnerships.', type: 'Neutral' },
    27: { meaning: 'The Scepter. Intellectual command, executive poise, and natural authority.', type: 'Extremely Auspicious' },
    28: { meaning: 'Law of Cycles. Early momentum that thrives with consistent focus.', type: 'Neutral' },
    29: { meaning: 'Karmic Clarity. Emotional resilience forged through transparent relationships.', type: 'Challenging' },
    30: { meaning: 'Pure Intellect. Superior creative imagination, teaching, and articulation.', type: 'Favorable' },
    31: { meaning: 'Quiet Philosopher. Original perspective and independent financial stability.', type: 'Favorable' },
    32: { meaning: 'Magician of Crowds. Magnetic public influence, media charm, and commercial reach.', type: 'Extremely Auspicious' },
    33: { meaning: 'Master Teacher. Compassionate leadership, harmony, and protective grace.', type: 'Extremely Auspicious' },
    37: { meaning: 'Sovereign Gold. Deep domestic warmth, honorable partnerships, and abundance.', type: 'Extremely Auspicious' },
    41: { meaning: 'Executive Force. Decisive strategy and upward career momentum.', type: 'Extremely Auspicious' },
    42: { meaning: 'Serene Grace. Artistic excellence, poise, and enduring prosperity.', type: 'Extremely Auspicious' }
  };

  const MISSING_NUMBER_REMEDIES = {
    1: {
      planet: 'Sun (Surya)',
      impact: 'Hesitation in self-expression, reserved leadership stance, or reluctance in public speaking.',
      gemstone: 'Natural Ruby (Manik) or Red Garnet in Gold/Copper',
      rudraksha: '1 Mukhi or 12 Mukhi Rudraksha',
      mantra: 'Om Hram Hreem Hroum Sah Suryaya Namaha (108 chants at sunrise)',
      practicalRemedy: 'Offer water to the rising Sun in a copper vessel daily and wake before 7 AM.'
    },
    2: {
      planet: 'Moon (Chandra)',
      impact: 'Heightened emotional sensitivity, shifting focus, or impatience during slow phases.',
      gemstone: 'Natural Pearl (Moti) or Moonstone set in Silver',
      rudraksha: '2 Mukhi Gauri-Shankar Rudraksha',
      mantra: 'Om Som Somaya Namaha',
      practicalRemedy: 'Drink water from a pure silver tumbler and seek maternal blessings daily.'
    },
    3: {
      planet: 'Jupiter (Guru)',
      impact: 'Slower accumulation of wealth, creative blocks, or unfinished academic goals.',
      gemstone: 'Yellow Sapphire (Pukhraj) or Citrine set in Gold/Brass',
      rudraksha: '5 Mukhi Nepali Rudraksha Mala',
      mantra: 'Om Gram Greem Groom Sah Gurave Namaha',
      practicalRemedy: 'Apply a subtle saffron or turmeric tilak and nurture a Tulsi plant at home.'
    },
    4: {
      planet: 'Rahu (North Node)',
      impact: 'Restless routine, scattered workspace habits, or impulsive planning.',
      gemstone: 'Hessonite Garnet (Gomed) in Ashtadhatu',
      rudraksha: '8 Mukhi Lord Ganesha Rudraksha',
      mantra: 'Om Raam Rahave Namaha',
      practicalRemedy: 'Keep your desk ordered and feed birds with multi-grain seeds on Saturdays.'
    },
    5: {
      planet: 'Mercury (Budh)',
      impact: 'Friction in commercial negotiation, communication hesitation, or nervous energy.',
      gemstone: 'Emerald (Panna) or Green Aventurine in Gold/Bronze',
      rudraksha: '4 Mukhi or 10 Mukhi Rudraksha',
      mantra: 'Om Bum Budhaya Namaha',
      practicalRemedy: 'Donate green vegetables on Wednesdays and carry a green-toned pen or stone.'
    },
    6: {
      planet: 'Venus (Shukra)',
      impact: 'Delayed domestic harmony, creative fatigue, or under-appreciation of personal comfort.',
      gemstone: 'White Zircon, Opal, or Diamond in Silver/Platinum',
      rudraksha: '6 Mukhi Lord Kartikeya Rudraksha',
      mantra: 'Om Shum Shukraya Namaha',
      practicalRemedy: 'Use subtle sandalwood or rose fragrance and donate white sweets on Fridays.'
    },
    7: {
      planet: 'Ketu (South Node)',
      impact: 'Detachment from inner intuition, analytical over-doubt, or trust hesitation.',
      gemstone: 'Cat’s Eye (Lehsuniya) or Tiger’s Eye in Silver',
      rudraksha: '9 Mukhi Goddess Durga Rudraksha',
      mantra: 'Om Kem Ketave Namaha',
      practicalRemedy: 'Practice 10 minutes of quiet breathwork daily and donate warm blankets in winter.'
    },
    8: {
      planet: 'Saturn (Shani)',
      impact: 'Impatience with long-term compounding, delays in property, or erratic pacing.',
      gemstone: 'Amethyst (Jamunia) or Blue Sapphire in Panchdhatu',
      rudraksha: '7 Mukhi Goddess Mahalaxmi Rudraksha',
      mantra: 'Om Sham Shanicharaya Namaha',
      practicalRemedy: 'Light a sesame or mustard-oil lamp on Saturday evenings and assist elders.'
    },
    9: {
      planet: 'Mars (Mangal)',
      impact: 'Lower physical drive, hesitation before bold decisions, or conserved energy.',
      gemstone: 'Red Coral (Moonga) or Carnelian in Copper/Gold',
      rudraksha: '3 Mukhi Lord Agni Rudraksha',
      mantra: 'Om Kram Kreem Kroum Sah Bhaumaya Namaha',
      practicalRemedy: 'Maintain brisk morning exercise and recite Hanuman Chalisa regularly.'
    }
  };

  // Crisp inline SVG library for dynamic JS sections (zero emojis)
  const SVG_ICONS = {
    gem: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>',
    rudraksha: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M17.66 6.34 6.34 17.66"/></svg>',
    yantra: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 21 19 3 19"/><polygon points="12 21 21 5 3 5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'
  };

  // -------------------------------------------------------------------------
  // 2. MATHEMATICAL ASTRO-NUMEROLOGY ENGINE
  // -------------------------------------------------------------------------
  function reduceToSingleDigit(num) {
    while (num > 9) {
      let sum = 0;
      while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
      }
      num = sum;
    }
    return num === 0 ? 9 : num;
  }

  function calculateDriver(day) {
    return reduceToSingleDigit(day);
  }

  function calculateConductor(day, month, year) {
    return reduceToSingleDigit(day + month + year);
  }

  function calculateChaldean(name) {
    const clean = (name || '').toUpperCase().replace(/[^A-Z]/g, '');
    let compound = 0;
    const breakdown = [];

    for (let i = 0; i < clean.length; i++) {
      const char = clean[i];
      const val = CHALDEAN_MAP[char] || 0;
      compound += val;
      breakdown.push({ char, val });
    }

    const single = reduceToSingleDigit(compound);
    const info = CHALDEAN_COMPOUND_MEANINGS[compound] || {
      meaning: `Root vibration ${single}, guided by ${PLANET_INFO[single]?.name || 'Cosmic Harmony'}. Performs best when balanced with your Driver and Conductor.`,
      type: [1, 3, 5, 6].includes(single) ? 'Favorable' : 'Neutral'
    };

    return {
      compound,
      single,
      meaning: info.meaning,
      type: info.type,
      breakdown
    };
  }

  function computeLoShuGrid(day, month, year, driver, conductor) {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    const dobDigits = `${day}${month}${year}${driver}${conductor}`.split('');

    for (let i = 0; i < dobDigits.length; i++) {
      const d = parseInt(dobDigits[i], 10);
      if (d >= 1 && d <= 9) {
        counts[d] = (counts[d] || 0) + 1;
      }
    }

    const planes = [
      { name: 'Golden Raj Yoga', numbers: [4, 5, 6], meaning: 'High material prosperity, refined lifestyle, and public recognition.', status: counts[4] > 0 && counts[5] > 0 && counts[6] > 0 },
      { name: 'Silver Property Yoga', numbers: [2, 5, 8], meaning: 'Real estate stability, long-term assets, and steady earth grounding.', status: counts[2] > 0 && counts[5] > 0 && counts[8] > 0 },
      { name: 'Mental Plane', numbers: [4, 9, 2], meaning: 'Sharp recall, analytical clarity, and strategic foresight.', status: counts[4] > 0 && counts[9] > 0 && counts[2] > 0 },
      { name: 'Emotional Plane', numbers: [3, 5, 7], meaning: 'Deep empathy, intuitive perception, and spiritual sensitivity.', status: counts[3] > 0 && counts[5] > 0 && counts[7] > 0 },
      { name: 'Practical Plane', numbers: [8, 1, 6], meaning: 'Applied execution, commercial discipline, and worldly mastery.', status: counts[8] > 0 && counts[1] > 0 && counts[6] > 0 },
      { name: 'Thought Plane', numbers: [4, 3, 8], meaning: 'Visionary planning and turning abstract ideas into concrete results.', status: counts[4] > 0 && counts[3] > 0 && counts[8] > 0 },
      { name: 'Will Power Plane', numbers: [9, 5, 1], meaning: 'Steadfast determination and resilience under pressure.', status: counts[9] > 0 && counts[5] > 0 && counts[1] > 0 },
      { name: 'Action Plane', numbers: [2, 7, 6], meaning: 'Decisive momentum and swift conversion of plans into motion.', status: counts[2] > 0 && counts[7] > 0 && counts[6] > 0 }
    ];

    const missingNumbers = [];
    for (let num = 1; num <= 9; num++) {
      if (counts[num] === 0) {
        missingNumbers.push({ num, ...MISSING_NUMBER_REMEDIES[num] });
      }
    }

    return { counts, planes, missingNumbers };
  }

  function calculatePersonalYear(day, month, targetYear = 2026) {
    const num = reduceToSingleDigit(day + month + targetYear);
    const forecasts = {
      1: 'Year of New Beginnings: Initiate independent ventures, assume leadership, and plant seeds for a new 9-year cycle.',
      2: 'Year of Partnerships: Strengthen alliances, cultivate patience, and let diplomatic collaboration guide decisions.',
      3: 'Year of Creative Growth: Expand communication, creative projects, and optimistic social connections.',
      4: 'Year of Foundation: Prioritize structured budgets, disciplined routines, health consistency, and solid groundwork.',
      5: 'Year of Dynamic Change: Embrace travel, career pivots, adaptability, and unexpected opportunities.',
      6: 'Year of Family & Harmony: Focus on domestic warmth, relationships, artistic comfort, and trusted responsibilities.',
      7: 'Year of Inner Wisdom: Ideal for deep research, spiritual clarity, skill mastery, and thoughtful reflection.',
      8: 'Year of Financial Harvest: Strong commercial authority, major investments, and executive advancement.',
      9: 'Year of Completion: Close lingering chapters gracefully, forgive old friction, and prepare for renewal.'
    };
    return {
      yearNumber: num,
      forecast: forecasts[num] || 'Year of balanced progress and clarity.'
    };
  }

  function generateNumerologyReport(name, dobString) {
    let day = 15, month = 8, year = 1998;
    if (dobString) {
      const parts = dobString.split('-');
      if (parts.length === 3) {
        year = parseInt(parts[0], 10) || 1998;
        month = parseInt(parts[1], 10) || 8;
        day = parseInt(parts[2], 10) || 15;
      }
    }

    const driver = calculateDriver(day);
    const conductor = calculateConductor(day, month, year);
    const chaldean = calculateChaldean(name);
    const loShu = computeLoShuGrid(day, month, year, driver, conductor);
    const personalYear = calculatePersonalYear(day, month, 2026);

    const dInfo = PLANET_INFO[driver];
    const cInfo = PLANET_INFO[conductor];

    return {
      name: name || 'Aryan Sharma',
      dob: dobString || '1998-08-15',
      driver,
      conductor,
      driverPlanet: dInfo.name,
      conductorPlanet: cInfo.name,
      driverLord: dInfo.lord,
      chaldeanCompound: chaldean.compound,
      chaldeanSingle: chaldean.single,
      chaldeanMeaning: chaldean.meaning,
      nameVibrationType: chaldean.type,
      chaldeanBreakdown: chaldean.breakdown,
      personalYear: personalYear.yearNumber,
      personalYearForecast: personalYear.forecast,
      loShuGrid: loShu.counts,
      activePlanes: loShu.planes,
      missingNumbers: loShu.missingNumbers,
      luckyColors: Array.from(new Set([...dInfo.color, ...cInfo.color])),
      luckyDays: Array.from(new Set([...dInfo.days, ...cInfo.days])),
      luckyNumbers: [driver, conductor, 1, 5, 6].filter((v, i, a) => a.indexOf(v) === i),
      unluckyNumbers: Array.from(new Set([...dInfo.enemy, ...cInfo.enemy]))
    };
  }

  function generateVedicKundli(name, dobString, birthTime = '12:00') {
    let day = 15, month = 8, year = 1998;
    if (dobString) {
      const parts = dobString.split('-');
      if (parts.length === 3) {
        year = parseInt(parts[0], 10) || 1998;
        month = parseInt(parts[1], 10) || 8;
        day = parseInt(parts[2], 10) || 15;
      }
    }

    const timeParts = (birthTime || '12:00').split(':');
    const hours = parseInt(timeParts[0], 10);
    const safeHours = isNaN(hours) ? 12 : hours;

    const zodiacSigns = [
      'Aries (Mesha)', 'Taurus (Vrishabha)', 'Gemini (Mithuna)', 'Cancer (Karka)',
      'Leo (Simha)', 'Virgo (Kanya)', 'Libra (Tula)', 'Scorpio (Vrishchika)',
      'Sagittarius (Dhanu)', 'Capricorn (Makara)', 'Aquarius (Kumbha)', 'Pisces (Meena)'
    ];

    const signLords = {
      'Aries (Mesha)': 'Mars (Mangal)',
      'Taurus (Vrishabha)': 'Venus (Shukra)',
      'Gemini (Mithuna)': 'Mercury (Budh)',
      'Cancer (Karka)': 'Moon (Chandra)',
      'Leo (Simha)': 'Sun (Surya)',
      'Virgo (Kanya)': 'Mercury (Budh)',
      'Libra (Tula)': 'Venus (Shukra)',
      'Scorpio (Vrishchika)': 'Mars (Mangal)',
      'Sagittarius (Dhanu)': 'Jupiter (Guru)',
      'Capricorn (Makara)': 'Saturn (Shani)',
      'Aquarius (Kumbha)': 'Saturn (Shani)',
      'Pisces (Meena)': 'Jupiter (Guru)'
    };

    const lagnaOffset = Math.floor((safeHours + (month * 2)) % 12);
    const ascendant = zodiacSigns[lagnaOffset];
    const moonIndex = (day * 3 + month * 5) % 12;
    const moonSign = zodiacSigns[moonIndex];
    const sunSign = zodiacSigns[(month + (day > 21 ? 0 : 11)) % 12];

    const nakshatras = [
      'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsha', 'Ardra',
      'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
      'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
      'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
      'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
    ];
    const nakshatra = nakshatras[(day * 7 + month * 3 + year) % 27];

    const planetaryAllocations = {};
    for (let h = 1; h <= 12; h++) planetaryAllocations[h] = [];

    const planets = [
      { full: 'Sun (Su)', abbr: 'Su' },
      { full: 'Moon (Mo)', abbr: 'Mo' },
      { full: 'Mars (Ma)', abbr: 'Ma' },
      { full: 'Mercury (Me)', abbr: 'Me' },
      { full: 'Jupiter (Ju)', abbr: 'Ju' },
      { full: 'Venus (Ve)', abbr: 'Ve' },
      { full: 'Saturn (Sa)', abbr: 'Sa' },
      { full: 'Rahu (Ra)', abbr: 'Ra' },
      { full: 'Ketu (Ke)', abbr: 'Ke' }
    ];

    planets.forEach((planet, idx) => {
      const targetHouse = ((day + idx * 2 + safeHours) % 12) + 1;
      planetaryAllocations[targetHouse].push(planet);
    });

    const houses = [];
    for (let i = 1; i <= 12; i++) {
      const sIndex = (lagnaOffset + (i - 1)) % 12;
      const signName = zodiacSigns[sIndex];
      houses.push({
        houseNumber: i,
        rashiNumber: sIndex + 1,
        sign: signName,
        lord: signLords[signName],
        planets: planetaryAllocations[i].map(p => p.full),
        planetCodes: planetaryAllocations[i].map(p => p.abbr)
      });
    }

    const lagnaLord = signLords[ascendant] || 'Jupiter (Guru)';
    let primaryStone = 'Yellow Sapphire (Pukhraj)';
    let reason = 'Strengthens Jupiter to support wisdom, steady wealth, and protective grace.';
    let metal = 'Gold or Brass';
    let finger = 'Index Finger';
    let dayToWear = 'Thursday morning';
    let mantra = 'Om Brim Brihaspataye Namaha';

    if (lagnaLord.includes('Sun')) {
      primaryStone = 'Natural Ruby (Manik)';
      reason = 'Empowers Sun for sovereign clarity, vitality, and public leadership.';
      metal = 'Copper or Gold';
      finger = 'Ring Finger';
      dayToWear = 'Sunday morning';
      mantra = 'Om Hram Hreem Hroum Sah Suryaya Namaha';
    } else if (lagnaLord.includes('Moon')) {
      primaryStone = 'Natural Pearl (Moti)';
      reason = 'Calms Chandra to nurture emotional equilibrium, intuition, and peace.';
      metal = 'Pure Silver';
      finger = 'Little Finger';
      dayToWear = 'Monday evening';
      mantra = 'Om Shram Shreem Shroum Sah Chandramase Namaha';
    } else if (lagnaLord.includes('Mars')) {
      primaryStone = 'Red Coral (Moonga)';
      reason = 'Strengthens Mangal for decisive courage, vitality, and asset growth.';
      metal = 'Copper or Gold';
      finger = 'Ring Finger';
      dayToWear = 'Tuesday morning';
      mantra = 'Om Kram Kreem Kroum Sah Bhaumaya Namaha';
    } else if (lagnaLord.includes('Mercury')) {
      primaryStone = 'Emerald (Panna)';
      reason = 'Sharpens Budh for commercial intelligence, speech clarity, and trade.';
      metal = 'Gold or Bronze';
      finger = 'Little Finger';
      dayToWear = 'Wednesday morning';
      mantra = 'Om Bram Breem Broum Sah Budhaya Namaha';
    } else if (lagnaLord.includes('Venus')) {
      primaryStone = 'White Zircon or Diamond';
      reason = 'Enhances Shukra for refinement, creative ease, and relationship warmth.';
      metal = 'Platinum or Silver';
      finger = 'Middle or Little Finger';
      dayToWear = 'Friday morning';
      mantra = 'Om Dram Dreem Droum Sah Shukraya Namaha';
    } else if (lagnaLord.includes('Saturn')) {
      primaryStone = 'Blue Sapphire or Amethyst';
      reason = 'Harmonizes Shani for long-term discipline, resilience, and career mastery.';
      metal = 'Panchdhatu or Silver';
      finger = 'Middle Finger';
      dayToWear = 'Saturday evening';
      mantra = 'Om Pram Preem Proum Sah Shanaishcharaya Namaha';
    }

    return {
      ascendant,
      moonSign,
      sunSign,
      nakshatra,
      houses,
      currentDasha: `${lagnaLord} Maha Dasha / Jupiter Antar`,
      gemstoneRecommendation: {
        primaryStone,
        metal,
        finger,
        day: dayToWear,
        mantra,
        reason
      }
    };
  }

  // -------------------------------------------------------------------------
  // 3. INCEPTION AI CONSULTATION ENGINE
  // -------------------------------------------------------------------------
  const INCEPTION_KEY = 'sk_11deff26a0f436cd4d04309b600414bf';
  const INCEPTION_URL = 'https://api.inceptionlabs.ai/v1';

  async function askAstroConsultant(userQuestion, numeroReport, kundliReport, chatHistory = []) {
    const systemPrompt = `You are "Astrova AI" (powered by Inception Labs Mercury-2), a refined, knowledgeable Vedic Astrologer and Numerology Master.
Verified user chart:
- Name: ${numeroReport.name}
- Birth Date: ${numeroReport.dob}
- Driver (Mulank): ${numeroReport.driver} (${numeroReport.driverPlanet})
- Conductor (Bhagyank): ${numeroReport.conductor} (${numeroReport.conductorPlanet})
- Chaldean Compound: ${numeroReport.chaldeanCompound} / ${numeroReport.chaldeanSingle} (${numeroReport.nameVibrationType})
- Personal Year 2026: ${numeroReport.personalYear} (${numeroReport.personalYearForecast})
- Missing Lo Shu Numbers: ${numeroReport.missingNumbers.map(m => m.num + ' (' + m.planet + ')').join(', ') || 'None'}
- Active Planes: ${numeroReport.activePlanes.filter(p => p.status).map(p => p.name).join(', ') || 'Balanced'}
${kundliReport ? `- Ascendant: ${kundliReport.ascendant}\n- Moon Rashi: ${kundliReport.moonSign}\n- Nakshatra: ${kundliReport.nakshatra}\n- Current Dasha: ${kundliReport.currentDasha}` : ''}

INSTRUCTIONS:
1. Keep the entire response concise (around 180-260 words) so it reads cleanly on a mobile screen and finishes completely without truncation.
2. Use ONLY short headings (##) and concise bullet points (- ). NEVER use Markdown tables (no pipe | syntax), NEVER use horizontal dividers (---), NEVER output HTML tags, and NEVER use emojis.
3. Directly answer the user query (career, love, finance, remedies) referencing their exact Driver, Conductor, Missing Numbers, and Lagna.
4. Recommend specific Gemstones, Rudraksha mukhis, Mantras, and practical daily habits.
5. Reply in polished English or Hinglish matching the user's tone.`;

    try {
      const messages = [
        { role: 'system', content: systemPrompt },
        ...chatHistory,
        { role: 'user', content: userQuestion }
      ];

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 18000);

      const response = await fetch(`${INCEPTION_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${INCEPTION_KEY}`
        },
        body: JSON.stringify({
          model: 'mercury-2',
          messages,
          temperature: 0.65,
          max_tokens: 2048
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) throw new Error(`Status ${response.status}`);

      const data = await response.json();
      const answer = data?.choices?.[0]?.message?.content;
      return answer || generateOfflineVedicAdvice(userQuestion, numeroReport, kundliReport);
    } catch (err) {
      return generateOfflineVedicAdvice(userQuestion, numeroReport, kundliReport);
    }
  }

  function generateOfflineVedicAdvice(question, numero, kundli) {
    const qLower = (question || '').toLowerCase();
    const primaryGem = kundli ? kundli.gemstoneRecommendation.primaryStone : `${numero.driverPlanet} Gemstone`;
    const rudraMap = { 1: '1 or 12', 2: '2', 3: '5', 4: '8', 5: '4', 6: '6', 7: '9', 8: '7', 9: '3' };
    const primaryRudra = `${rudraMap[numero.driver] || '5'} Mukhi Rudraksha`;

    let advice = `Namaste **${numero.name}**. Based on your chart:\n\n`;

    if (qLower.includes('career') || qLower.includes('job') || qLower.includes('business') || qLower.includes('money')) {
      advice += `**Career & Financial Outlook (2026)**\n`;
      advice += `Your Mulank **${numero.driver} (${numero.driverPlanet})** and Bhagyank **${numero.conductor} (${numero.conductorPlanet})** align with **Personal Year ${numero.personalYear}**.\n`;
      advice += `${numero.personalYearForecast}\n\n`;
      advice += `**Recommended Alignment**\n`;
      advice += `- Gemstone: **${primaryGem}**\n`;
      advice += `- Rudraksha: **${primaryRudra}**\n`;
      advice += `- Power Colors: **${numero.luckyColors.join(', ')}**`;
    } else if (qLower.includes('love') || qLower.includes('marriage') || qLower.includes('compatibility') || qLower.includes('relationship')) {
      advice += `**Marriage & Compatibility Reading**\n`;
      advice += `Your name resonates at Chaldean **${numero.chaldeanCompound}** (Root **${numero.chaldeanSingle}**, **${numero.nameVibrationType}**).\n`;
      advice += `Most harmonious partner numbers for Mulank ${numero.driver}: **${numero.luckyNumbers.join(', ')}**.\n\n`;
      advice += `**Relationship Remedy**\n`;
      advice += `- Consider **Natural Moonstone** or **Rose Quartz** on Friday mornings to soften Venus-Moon harmony.`;
    } else if (qLower.includes('stone') || qLower.includes('gemstone') || qLower.includes('remedy') || qLower.includes('rudraksha')) {
      advice += `**Personalized Gemstone Prescription**\n`;
      if (kundli) {
        advice += `- Primary Stone: **${kundli.gemstoneRecommendation.primaryStone}** in ${kundli.gemstoneRecommendation.metal}\n`;
        advice += `- Finger & Day: ${kundli.gemstoneRecommendation.finger} on ${kundli.gemstoneRecommendation.day}\n`;
        advice += `- Mantra: *${kundli.gemstoneRecommendation.mantra}*\n`;
      }
      advice += `- Complementary Bead: **${primaryRudra}**`;
    } else {
      advice += `With Driver **${numero.driver} (${numero.driverLord})** and Chaldean Root **${numero.chaldeanSingle}**, your core matrix is well positioned.\n\n`;
      if (numero.missingNumbers.length > 0) {
        const top = numero.missingNumbers[0];
        advice += `**Primary Lo Shu Deficit — Number ${top.num} (${top.planet})**\n`;
        advice += `- Focus Area: ${top.impact}\n`;
        advice += `- Gemstone: ${top.gemstone}\n`;
        advice += `- Mantra: *${top.mantra}*\n`;
        advice += `- Daily Practice: ${top.practicalRemedy}`;
      }
    }

    return advice;
  }

  function generateCatalogRemedies(numero, kundli) {
    const list = [];

    if (kundli) {
      list.push({
        name: kundli.gemstoneRecommendation.primaryStone,
        category: 'Primary Lagna Gemstone',
        desc: `Calibrated for your ${kundli.ascendant} Ascendant and Mulank ${numero.driver}.`,
        benefits: kundli.gemstoneRecommendation.reason,
        howToWear: `Set in ${kundli.gemstoneRecommendation.metal} on the ${kundli.gemstoneRecommendation.finger} (${kundli.gemstoneRecommendation.day}).`,
        mantra: kundli.gemstoneRecommendation.mantra,
        iconSvg: SVG_ICONS.gem
      });
    }

    const rudrakshaMap = {
      1: { name: '1 Mukhi / 12 Mukhi Rudraksha', benefit: 'Strengthens Sun vitality, clarity of authority, and confident focus.' },
      2: { name: '2 Mukhi Gauri-Shankar Rudraksha', benefit: 'Supports emotional calmness, empathy, and harmonious relationships.' },
      3: { name: '5 Mukhi Nepali Rudraksha', benefit: 'Sharpens memory, Jupiterian wisdom, and peaceful concentration.' },
      4: { name: '8 Mukhi Ganesha Rudraksha', benefit: 'Clears sudden delays and stabilizes scattered Rahu energies.' },
      5: { name: '4 Mukhi / 10 Mukhi Rudraksha', benefit: 'Boosts Mercury intellect, articulate speech, and business acumen.' },
      6: { name: '6 Mukhi Kartikeya Rudraksha', benefit: 'Refines Venusian creativity, poise, and domestic comfort.' },
      7: { name: '9 Mukhi Durga Rudraksha', benefit: 'Deepens intuitive discernment and shields against anxiety.' },
      8: { name: '7 Mukhi Mahalaxmi Rudraksha', benefit: 'Stabilizes Saturnian perseverance and financial steadiness.' },
      9: { name: '3 Mukhi Agni Rudraksha', benefit: 'Restores Mars stamina, drive, and decisive clarity.' }
    };
    const rud = rudrakshaMap[numero.driver] || rudrakshaMap[1];

    list.push({
      name: rud.name,
      category: 'Sacred Rudraksha',
      desc: 'Authentic Himalayan bead energized for your ruling Mulank planet.',
      benefits: rud.benefit,
      howToWear: 'Wear on a silk red or yellow thread on Monday or Thursday morning.',
      mantra: 'Om Namah Shivaya (108 chants)',
      iconSvg: SVG_ICONS.rudraksha
    });

    numero.missingNumbers.slice(0, 2).forEach(missing => {
      list.push({
        name: missing.gemstone,
        category: `Missing Number ${missing.num} Balance`,
        desc: `Addresses absent ${missing.planet} frequency in your Lo Shu Grid.`,
        benefits: missing.impact,
        howToWear: missing.practicalRemedy,
        mantra: missing.mantra,
        iconSvg: SVG_ICONS.compass
      });
    });

    list.push({
      name: '24K Gold-Plated Sri Yantra',
      category: 'Vedic Yantra',
      desc: 'Sacred geometric mandala supporting financial flow and spatial harmony.',
      benefits: 'Balances stagnant domestic/workspace energy and anchors abundance.',
      howToWear: 'Place in the North-East corner of your desk or home altar facing East.',
      mantra: 'Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed',
      iconSvg: SVG_ICONS.yantra
    });

    return list;
  }

  // -------------------------------------------------------------------------
  // 4. UI CONTROLLERS & RENDERERS
  // -------------------------------------------------------------------------
  let currentNumero = null;
  let currentKundli = null;
  const chatHistory = [];

  function switchTab(tabId) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-tab') === tabId);
    });

    document.querySelectorAll('.tab-pane').forEach(pane => {
      const match = pane.id === tabId;
      pane.style.display = match ? 'block' : 'none';
      pane.classList.toggle('active', match);
    });

    const scrollArea = document.getElementById('app-scroll-area');
    if (scrollArea) scrollArea.scrollTop = 0;
  }

  function switchSegment(segId) {
    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-seg') === segId);
    });

    document.querySelectorAll('.seg-pane').forEach(pane => {
      const match = pane.id === segId;
      pane.style.display = match ? 'block' : 'none';
      pane.classList.toggle('active', match);
    });
  }

  function formatDisplayDate(dobStr) {
    if (!dobStr) return '15 Aug 1998';
    const d = new Date(dobStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dobStr;
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function renderLoShuGrid(counts) {
    const gridLayout = [
      [4, 9, 2],
      [3, 5, 7],
      [8, 1, 6]
    ];
    const container = document.getElementById('loshu-grid-container');
    if (!container) return;

    let html = '';
    gridLayout.forEach(row => {
      html += '<div class="loshu-row">';
      row.forEach(num => {
        const count = counts[num] || 0;
        const isPresent = count > 0;
        const displayVal = isPresent ? String(num).repeat(Math.min(count, 4)) : String(num);
        const planetShort = PLANET_INFO[num].name.split(' ')[0];
        html += `
          <div class="loshu-cell ${isPresent ? 'present' : 'missing'}">
            <div class="cell-num">${displayVal}</div>
            <div class="cell-sub">${planetShort}${isPresent ? '' : ' · Absent'}</div>
          </div>
        `;
      });
      html += '</div>';
    });
    container.innerHTML = html;
  }

  function renderPlanes(planes) {
    const list = document.getElementById('planes-list');
    if (!list) return;

    list.innerHTML = planes.map(p => `
      <div class="plane-row">
        <div class="plane-top">
          <div>
            <span class="plane-name">${p.name}</span>
            <span class="plane-nums">[${p.numbers.join('-')}]</span>
          </div>
          <span class="tone-badge ${p.status ? 'active' : 'inactive'}">
            ${p.status ? 'Active' : 'Inactive'}
          </span>
        </div>
        <p class="plane-desc">${p.meaning}</p>
      </div>
    `).join('');
  }

  function renderMissingNumbers(missingList) {
    const container = document.getElementById('missing-numbers-container');
    if (!container) return;

    if (missingList.length === 0) {
      container.innerHTML = '<div class="empty-state-box">No missing numbers detected. All 9 elemental numbers are present in your Lo Shu Matrix.</div>';
      return;
    }

    container.innerHTML = missingList.map(item => `
      <div class="missing-item">
        <div class="missing-head">
          <span class="missing-tag">Missing Number ${item.num}</span>
          <span class="missing-planet">${item.planet}</span>
        </div>
        <div class="missing-grid-info">
          <div><strong>Impact:</strong> ${item.impact}</div>
          <div><strong>Gemstone:</strong> ${item.gemstone}</div>
          <div><strong>Rudraksha:</strong> ${item.rudraksha}</div>
          <div><strong>Mantra:</strong> <em>${item.mantra}</em></div>
          <div><strong>Daily Practice:</strong> ${item.practicalRemedy}</div>
        </div>
      </div>
    `).join('');
  }

  function updateChaldeanDisplay(res) {
    const elComp = document.getElementById('chaldean-live-compound');
    const elSingle = document.getElementById('chaldean-live-single');
    const elVib = document.getElementById('chaldean-live-vibration');
    const elMeaning = document.getElementById('chaldean-live-meaning');
    const elBreak = document.getElementById('chaldean-letter-breakdown');

    if (elComp) elComp.textContent = res.compound;
    if (elSingle) elSingle.textContent = `${res.single} · ${PLANET_INFO[res.single]?.name.split(' ')[0] || 'Cosmic'}`;

    if (elVib) {
      elVib.textContent = res.type;
      const cls = res.type.toLowerCase().includes('extremely') ? 'auspicious'
        : res.type.toLowerCase().includes('favorable') ? 'favorable'
        : res.type.toLowerCase().includes('challenging') ? 'challenging' : 'neutral';
      elVib.className = `tone-badge ${cls}`;
    }

    if (elMeaning) elMeaning.textContent = res.meaning;

    if (elBreak && res.breakdown) {
      elBreak.innerHTML = res.breakdown.map(item => `
        <div class="letter-chip">
          <span class="char">${item.char}</span>
          <span class="val">${item.val}</span>
        </div>
      `).join('');
    }
  }

  function renderKundliTab(kundli) {
    const elLagna = document.getElementById('disp-lagna');
    const elMoon = document.getElementById('disp-moon-sign');
    const elSun = document.getElementById('disp-sun-sign');
    const elNak = document.getElementById('disp-nakshatra');
    const elDasha = document.getElementById('disp-dasha');

    if (elLagna) elLagna.textContent = kundli.ascendant;
    if (elMoon) elMoon.textContent = kundli.moonSign;
    if (elSun) elSun.textContent = kundli.sunSign;
    if (elNak) elNak.textContent = kundli.nakshatra;
    if (elDasha) elDasha.textContent = kundli.currentDasha;

    // Dynamically populate SVG North Indian Diamond Chart
    kundli.houses.forEach(h => {
      const rashiEl = document.getElementById(`svg-h${h.houseNumber}-rashi`);
      const planetEl = document.getElementById(`svg-h${h.houseNumber}-planets`);
      if (rashiEl) rashiEl.textContent = String(h.rashiNumber);
      if (planetEl) planetEl.textContent = h.planetCodes.join(' ');
    });

    const gem = kundli.gemstoneRecommendation;
    const gemBox = document.getElementById('kundli-gem-box');
    if (gemBox) {
      gemBox.innerHTML = `
        <div class="gem-rx-panel">
          <div class="gem-rx-title">${gem.primaryStone}</div>
          <p class="gem-rx-reason">${gem.reason}</p>
          <div class="gem-specs">
            <div><strong>Metal:</strong> ${gem.metal}</div>
            <div><strong>Finger:</strong> ${gem.finger}</div>
            <div><strong>Day:</strong> ${gem.day}</div>
            <div><strong>Mantra:</strong> <em>${gem.mantra}</em></div>
          </div>
        </div>
      `;
    }

    const housesList = document.getElementById('kundli-houses-list');
    if (housesList) {
      housesList.innerHTML = kundli.houses.map(h => `
        <div class="house-row">
          <div class="house-left">
            <div class="house-idx">H${h.houseNumber}</div>
            <div>
              <div class="house-sign">${h.sign}</div>
              <div class="house-lord">Lord: ${h.lord}</div>
            </div>
          </div>
          <div class="house-planets">
            ${h.planets.length > 0
              ? h.planetCodes.map(p => `<span class="planet-tag">${p}</span>`).join('')
              : '<span style="font-size:11px;color:#A8A29E;">Empty</span>'}
          </div>
        </div>
      `).join('');
    }
  }

  function renderRemediesCatalog(numero, kundli) {
    const container = document.getElementById('remedies-list');
    if (!container) return;

    const items = generateCatalogRemedies(numero, kundli);
    container.innerHTML = items.map(it => `
      <div class="remedy-card">
        <div class="remedy-card-head">
          <div class="remedy-svg-badge">${it.iconSvg}</div>
          <div>
            <div class="remedy-cat">${it.category}</div>
            <h3 class="remedy-title">${it.name}</h3>
          </div>
        </div>
        <p class="remedy-desc">${it.desc}</p>
        <div class="remedy-detail"><strong>Benefits:</strong> ${it.benefits}</div>
        <div class="remedy-detail"><strong>Usage:</strong> ${it.howToWear}</div>
        ${it.mantra ? `<div class="remedy-detail"><strong>Mantra:</strong> <em>${it.mantra}</em></div>` : ''}
      </div>
    `).join('');
  }

  function calculateAll(collapseEditor = false) {
    const nameInput = document.getElementById('input-name');
    const dobInput = document.getElementById('input-dob');
    const timeInput = document.getElementById('input-time');
    const chaldeanInput = document.getElementById('chaldean-live-name-input');

    const name = (nameInput && nameInput.value.trim()) || 'Aryan Sharma';
    const dob = (dobInput && dobInput.value) || '1998-08-15';
    const birthTime = (timeInput && timeInput.value) || '12:00';

    if (chaldeanInput && (!chaldeanInput.dataset.userEdited)) {
      chaldeanInput.value = name;
    }

    // Update top profile strip
    const elInit = document.getElementById('profile-initial');
    const elSumName = document.getElementById('summary-name');
    const elSumDob = document.getElementById('summary-dob');
    if (elInit) elInit.textContent = name.charAt(0).toUpperCase();
    if (elSumName) elSumName.textContent = name;
    if (elSumDob) elSumDob.textContent = `${formatDisplayDate(dob)} · ${birthTime}`;

    currentNumero = generateNumerologyReport(name, dob);
    currentKundli = generateVedicKundli(name, dob, birthTime);

    // Overview metrics
    document.getElementById('disp-driver').textContent = currentNumero.driver;
    document.getElementById('disp-driver-planet').textContent = currentNumero.driverPlanet;
    const lordEl = document.getElementById('disp-driver-lord');
    if (lordEl) lordEl.textContent = currentNumero.driverLord;

    document.getElementById('disp-conductor').textContent = currentNumero.conductor;
    document.getElementById('disp-conductor-planet').textContent = currentNumero.conductorPlanet;
    document.getElementById('disp-personal-year').textContent = `Cycle ${currentNumero.personalYear}`;
    document.getElementById('disp-chaldean-single').textContent = `${currentNumero.chaldeanSingle} · ${currentNumero.nameVibrationType.split(' ')[0]}`;

    document.getElementById('disp-year-forecast').textContent = currentNumero.personalYearForecast;
    document.getElementById('disp-lucky-colors').textContent = currentNumero.luckyColors.join(', ');
    document.getElementById('disp-lucky-days').textContent = currentNumero.luckyDays.join(', ');
    document.getElementById('disp-lucky-nums').textContent = currentNumero.luckyNumbers.join(', ');
    document.getElementById('disp-unlucky-nums').textContent = currentNumero.unluckyNumbers.map(n => `No. ${n}`).join(', ') || 'None';

    // Numerology sub-views
    renderLoShuGrid(currentNumero.loShuGrid);
    renderPlanes(currentNumero.activePlanes);
    renderMissingNumbers(currentNumero.missingNumbers);
    updateChaldeanDisplay({
      compound: currentNumero.chaldeanCompound,
      single: currentNumero.chaldeanSingle,
      meaning: currentNumero.chaldeanMeaning,
      type: currentNumero.nameVibrationType,
      breakdown: currentNumero.chaldeanBreakdown
    });

    // Kundli & Remedies
    renderKundliTab(currentKundli);
    renderRemediesCatalog(currentNumero, currentKundli);

    if (collapseEditor) {
      const drawer = document.getElementById('profile-editor-drawer');
      const toggleBtn = document.getElementById('btn-toggle-editor');
      if (drawer && !drawer.classList.contains('collapsed')) {
        drawer.classList.add('collapsed');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  // -------------------------------------------------------------------------
  // 5. CHAT SYSTEM
  // -------------------------------------------------------------------------
  async function handleSendMessage(customPrompt) {
    const input = document.getElementById('chat-input');
    const question = customPrompt || (input && input.value.trim());
    if (!question) return;

    if (!customPrompt && input) input.value = '';

    const thread = document.getElementById('chat-thread');
    if (!thread) return;

    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.textContent = question;
    thread.appendChild(userBubble);

    const botBubble = document.createElement('div');
    botBubble.className = 'chat-bubble bot';
    botBubble.innerHTML = '<em>Reading planetary alignments...</em>';
    thread.appendChild(botBubble);
    thread.scrollTop = thread.scrollHeight;

    if (!currentNumero) calculateAll(false);

    try {
      const answer = await askAstroConsultant(question, currentNumero, currentKundli, chatHistory);
      botBubble.innerHTML = formatMarkdown(answer);
      chatHistory.push({ role: 'user', content: question });
      chatHistory.push({ role: 'assistant', content: answer });
    } catch (err) {
      botBubble.textContent = 'Namaste. Please check your connection and try asking again.';
    } finally {
      thread.scrollTop = thread.scrollHeight;
    }
  }

  function formatMarkdown(text) {
    if (!text) return '';
    // Normalize literal <br> tags before escaping
    let clean = text.replace(/<br\s*\/?>/gi, '\n');
    clean = clean
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Convert Markdown pipe tables & dividers gracefully
    const lines = clean.split('\n');
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (/^\|[\s\-:|]*\|?$/.test(line)) {
        continue; // Skip markdown table separator row
      }
      if (/^[-_*]{3,}$/.test(line)) {
        out.push('<hr style="border:none;border-top:1px solid #EFE7D6;margin:8px 0;"/>');
        continue;
      }
      if (line.startsWith('|')) {
        const trimmed = line.endsWith('|') ? line.slice(1, -1) : line.slice(1);
        const cells = trimmed.split('|').map(c => c.trim()).filter(Boolean);
        if (cells.length >= 2) {
          out.push(`<div style="padding:4px 0;border-bottom:1px solid #F3ECE0;"><strong>${cells[0]}</strong>: ${cells.slice(1).join(' · ')}</div>`);
        } else if (cells.length === 1) {
          out.push(`<div>${cells[0]}</div>`);
        }
        continue;
      }
      out.push(lines[i]);
    }

    return out.join('\n')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^### (.*)$/gm, '<h4 style="margin:8px 0 3px;color:#8C5304;font-size:13px;">$1</h4>')
      .replace(/^## (.*)$/gm, '<h3 style="margin:10px 0 4px;color:#8C5304;font-size:14px;">$1</h3>')
      .replace(/^[\-\*] (.*)$/gm, '<div style="padding-left:10px;margin:2px 0;">• $1</div>')
      .replace(/\n\n+/g, '<br/><br/>')
      .replace(/\n/g, '<br/>');
  }

  // -------------------------------------------------------------------------
  // 6. INITIALIZATION
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    // Attempt Capacitor StatusBar configuration safely if running on native Android
    try {
      const sb = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.StatusBar;
      if (sb) {
        sb.setOverlaysWebView({ overlay: false }).catch(() => {});
        sb.setStyle({ style: 'LIGHT' }).catch(() => {});
        sb.setBackgroundColor({ color: '#FFFDF7' }).catch(() => {});
      }
    } catch (_) {}

    // Bottom Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const tab = item.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    // Numerology Segmented Control
    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const seg = btn.getAttribute('data-seg');
        if (seg) switchSegment(seg);
      });
    });

    // Overview quick metric jumps
    const jumpChaldean = document.getElementById('jump-chaldean');
    if (jumpChaldean) {
      jumpChaldean.addEventListener('click', () => {
        switchTab('tab-numero');
        switchSegment('seg-chaldean');
      });
    }

    const jumpYear = document.getElementById('jump-year');
    if (jumpYear) {
      jumpYear.addEventListener('click', () => {
        switchTab('tab-numero');
        switchSegment('seg-loshu');
      });
    }

    // Profile Editor Drawer toggle
    const toggleBtn = document.getElementById('btn-toggle-editor');
    const drawer = document.getElementById('profile-editor-drawer');
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', () => {
        const isCollapsed = drawer.classList.toggle('collapsed');
        toggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
      });
    }

    // Analyze Cosmic Blueprint CTA
    const btnCalc = document.getElementById('btn-calculate');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        btnCalc.innerHTML = '<span>Calculating...</span><span class="spinner"></span>';
        setTimeout(() => {
          calculateAll(true);
          btnCalc.innerHTML = '<span>Analyze Cosmic Blueprint</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
        }, 180);
      });
    }

    // Live Chaldean Input Tester
    const chaldeanLiveInput = document.getElementById('chaldean-live-name-input');
    if (chaldeanLiveInput) {
      chaldeanLiveInput.addEventListener('input', () => {
        chaldeanLiveInput.dataset.userEdited = 'true';
        const val = chaldeanLiveInput.value.trim() || 'Aryan Sharma';
        updateChaldeanDisplay(calculateChaldean(val));
      });
    }

    // Chat actions
    const btnSend = document.getElementById('btn-send-chat');
    if (btnSend) btnSend.addEventListener('click', () => handleSendMessage());

    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
      chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSendMessage();
        }
      });
    }

    document.querySelectorAll('.prompt-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const p = chip.getAttribute('data-prompt');
        if (p) handleSendMessage(p);
      });
    });

    // Initial render
    calculateAll(false);
  });

})();
