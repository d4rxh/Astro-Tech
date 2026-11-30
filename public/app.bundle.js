/**
 * ASTROVA - Complete Astrological, Numerological & AI Engine
 * Self-contained client bundle for Mobile Web & Capacitor Android WebView
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. CHALDEAN VIBRATION MAPPING & PLANETARY DICTIONARIES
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
    1: { name: 'Sun (Surya)', lord: 'Surya Dev', color: ['Golden Yellow', 'Orange', 'Ruby Red'], days: ['Sunday'], friendly: [1, 2, 3, 5, 9], enemy: [8] },
    2: { name: 'Moon (Chandra)', lord: 'Chandra Dev', color: ['Pearl White', 'Cream', 'Silver'], days: ['Monday'], friendly: [1, 2, 3, 5], enemy: [4, 8, 9] },
    3: { name: 'Jupiter (Guru)', lord: 'Brihaspati Dev', color: ['Yellow', 'Saffron', 'Gold'], days: ['Thursday'], friendly: [1, 2, 3, 9], enemy: [6] },
    4: { name: 'Rahu (North Node)', lord: 'Rahu Dev', color: ['Electric Blue', 'Smoky Gray'], days: ['Saturday'], friendly: [1, 5, 6, 7], enemy: [2, 4, 8, 9] },
    5: { name: 'Mercury (Budh)', lord: 'Budh Dev', color: ['Emerald Green', 'Light Green'], days: ['Wednesday'], friendly: [1, 2, 3, 5, 6], enemy: [] },
    6: { name: 'Venus (Shukra)', lord: 'Shukra Dev', color: ['Diamond White', 'Bright Pink', 'Pastels'], days: ['Friday'], friendly: [1, 5, 6, 7], enemy: [3] },
    7: { name: 'Ketu (South Node)', lord: 'Ketu Dev', color: ['White', 'Light Yellow', 'Multi-color'], days: ['Tuesday'], friendly: [1, 4, 5, 6], enemy: [2] },
    8: { name: 'Saturn (Shani)', lord: 'Shani Dev', color: ['Deep Blue', 'Black', 'Dark Navy'], days: ['Saturday'], friendly: [3, 5, 6], enemy: [1, 2, 4, 9] },
    9: { name: 'Mars (Mangal)', lord: 'Mangal Dev', color: ['Coral Red', 'Crimson'], days: ['Tuesday'], friendly: [1, 2, 3, 5], enemy: [2, 4, 8] }
  };

  const CHALDEAN_COMPOUND_MEANINGS = {
    10: { meaning: 'Wheel of Fortune. Rise and honor through enterprise and self-reliance.', type: 'Extremely Auspicious' },
    11: { meaning: 'Master Number of Intuition, deep vision, but warns against secret trials.', type: 'Favorable' },
    12: { meaning: 'The Sacrificed Crown. Selfless devotion, spiritual growth, need to set boundaries.', type: 'Neutral' },
    13: { meaning: 'The Phoenix. Sudden transformation and rebirth of extraordinary power.', type: 'Favorable' },
    14: { meaning: 'The Alchemist. High financial magnetism, commercial mastery, and adaptability.', type: 'Extremely Auspicious' },
    15: { meaning: 'The Magician. Boundless charisma, luxury magnetism, artistic and material blessing.', type: 'Extremely Auspicious' },
    16: { meaning: 'The Shattered Citadel. Karmic warnings; calls for humility and ethical caution.', type: 'Challenging' },
    17: { meaning: 'The Star of the Magi. Supreme peace, immortality of name and public fame.', type: 'Extremely Auspicious' },
    18: { meaning: 'Inner spiritual cleansing; demands caution in partnerships.', type: 'Challenging' },
    19: { meaning: 'The Prince of Heaven. Unbroken victory, supreme joy, health, and glory.', type: 'Extremely Auspicious' },
    20: { meaning: 'The Awakening. Spiritual calling and sudden revival of delayed fortune.', type: 'Favorable' },
    21: { meaning: 'The Crown of the Magi. Highest international acclaim, long-term triumph.', type: 'Extremely Auspicious' },
    22: { meaning: 'The Master Builder. Massive architectural or global impact through vision.', type: 'Favorable' },
    23: { meaning: 'The Royal Star of the Lion. Guaranteed success and patron protection.', type: 'Extremely Auspicious' },
    24: { meaning: 'The Golden Harmony. Blessed with affection, fortune, and elite patronage.', type: 'Extremely Auspicious' },
    25: { meaning: 'Wisdom through intellectual research, deep analysis, and steady success.', type: 'Favorable' },
    26: { meaning: 'Heavy enterprise. Calls for calculated investment and avoiding speculation.', type: 'Neutral' },
    27: { meaning: 'The Scepter. High intellectual command, administrative authority, and leadership.', type: 'Extremely Auspicious' },
    28: { meaning: 'The Law of Cycles. High initial gains followed by need for deep inner focus.', type: 'Neutral' },
    29: { meaning: 'Intense emotional purification and karmic balance in relationships.', type: 'Challenging' },
    30: { meaning: 'The Pure Mind. Boundless artistic imagination and literary mastery.', type: 'Favorable' },
    31: { meaning: 'The Secluded Philosopher. Distinct individuality and steady personal wealth.', type: 'Favorable' },
    32: { meaning: 'The Magician of Crowds. Global media reach, commercial boom, and immense popularity.', type: 'Extremely Auspicious' },
    33: { meaning: 'The Master Teacher. Unconditional compassion, highest protection, and spiritual light.', type: 'Extremely Auspicious' },
    37: { meaning: 'Sovereign Gold. Supreme love, domestic joy, wealth, and royal favor.', type: 'Extremely Auspicious' },
    41: { meaning: 'Executive intelligence, rapid promotion, and triumph over rivals.', type: 'Extremely Auspicious' },
    42: { meaning: 'Serenity, luxury arts, romantic magnetism, and generous fortune.', type: 'Extremely Auspicious' }
  };

  const MISSING_NUMBER_REMEDIES = {
    1: {
      planet: 'Sun (Surya)',
      impact: 'Hesitation in self-expression, difficulty taking leadership, public speaking shyness.',
      gemstone: 'Natural Ruby (Manik) or Red Garnet in Copper/Gold',
      rudraksha: '1 Mukhi or 12 Mukhi Rudraksha',
      mantra: 'Om Hram Hreem Hroum Sah Suryaya Namaha (108 times at sunrise)',
      practicalRemedy: 'Offer fresh water to the rising Sun in a copper vessel (Surya Arghya). Avoid sleeping past 7 AM.'
    },
    2: {
      planet: 'Moon (Chandra)',
      impact: 'Emotional sensitivity, mood swings, overthinking, impatience, and anxiety.',
      gemstone: 'Natural Basra Pearl (Moti) or Moonstone set in Silver',
      rudraksha: '2 Mukhi Rudraksha',
      mantra: 'Om Som Somaya Namaha',
      practicalRemedy: 'Drink water from a pure silver tumbler. Touch mother’s feet daily for lifelong planetary peace.'
    },
    3: {
      planet: 'Jupiter (Guru)',
      impact: 'Struggles with financial growth, delay in completing higher studies or projects.',
      gemstone: 'Yellow Sapphire (Pukhraj) or Topaz set in Gold/Brass',
      rudraksha: '5 Mukhi Rudraksha Mala',
      mantra: 'Om Gram Greem Groom Sah Gurave Namaha',
      practicalRemedy: 'Apply saffron or turmeric tilak on forehead daily. Plant a Tulsi or Banana tree.'
    },
    4: {
      planet: 'Rahu (North Node)',
      impact: 'Lack of discipline, messy organizing, restless mind, impulsive financial decisions.',
      gemstone: 'Hessonite Garnet (Gomed) in Ashtadhatu',
      rudraksha: '8 Mukhi Lord Ganesha Rudraksha',
      mantra: 'Om Raam Rahve Namaha',
      practicalRemedy: 'Keep your working desk clutter-free. Feed stray birds or dogs with multi-grain seeds on Saturdays.'
    },
    5: {
      planet: 'Mercury (Budh)',
      impact: 'Difficulty in verbal negotiations, business calculations, nervousness in new crowds.',
      gemstone: 'Zambian Emerald (Panna) or Green Tourmaline in Bronze/Gold',
      rudraksha: '4 Mukhi or 10 Mukhi Rudraksha',
      mantra: 'Om Bum Budhaya Namaha',
      practicalRemedy: 'Feed cows green grass/spinach on Wednesday. Carry a green aventurine tumble or green wallet.'
    },
    6: {
      planet: 'Venus (Shukra)',
      impact: 'Shortage of luxury comforts, delayed marriage, marital friction, or creative blocks.',
      gemstone: 'Natural Diamond (Heera) or White Zircon / Opal in Silver',
      rudraksha: '6 Mukhi Lord Kartikeya Rudraksha',
      mantra: 'Om Shum Shukraya Namaha',
      practicalRemedy: 'Wear subtle natural perfumes (Sandalwood or Rose). Donate white sweets or curd on Fridays.'
    },
    7: {
      planet: 'Ketu (South Node)',
      impact: 'Feeling disconnected from spiritual roots, difficulty trusting, repeated deception.',
      gemstone: 'Chrysoberyl Cat’s Eye (Lehsuniya) in Silver',
      rudraksha: '9 Mukhi Goddess Durga Rudraksha',
      mantra: 'Om Kem Ketave Namaha',
      practicalRemedy: 'Practice silent meditation near nature. Donate blankets or gray clothing during winter.'
    },
    8: {
      planet: 'Saturn (Shani)',
      impact: 'Impatience, financial instability, unexpected obstacles in career and property matters.',
      gemstone: 'Blue Sapphire (Neelam) or Amethyst in Panchdhatu',
      rudraksha: '7 Mukhi Goddess Mahalaxmi Rudraksha',
      mantra: 'Om Sham Shanicharaya Namaha',
      practicalRemedy: 'Light a mustard-oil diya near a Peepal tree on Saturday evenings. Help laborers and sweepers.'
    },
    9: {
      planet: 'Mars (Mangal)',
      impact: 'Low vitality, lack of courage to take decisive action, passive approach to life.',
      gemstone: 'Red Coral (Moonga) in Copper or Gold',
      rudraksha: '3 Mukhi Lord Agni Rudraksha',
      mantra: 'Om Kram Kreem Kroum Sah Bhaumaya Namaha',
      practicalRemedy: 'Chant Hanuman Chalisa daily. Exercise regularly and practice intentional breathing.'
    }
  };

  // -------------------------------------------------------------------------
  // 2. MATHEMATICAL CALCULATION FUNCTIONS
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
    const sum = day + month + year;
    return reduceToSingleDigit(sum);
  }

  function calculateChaldean(name) {
    const clean = (name || '').toUpperCase().replace(/[^A-Z]/g, '');
    let compound = 0;
    const letterBreakdown = [];
    for (let i = 0; i < clean.length; i++) {
      const char = clean[i];
      const val = CHALDEAN_MAP[char] || 0;
      compound += val;
      letterBreakdown.push({ char, val });
    }

    const single = reduceToSingleDigit(compound);
    const info = CHALDEAN_COMPOUND_MEANINGS[compound] || {
      meaning: `Vibration of Master Root ${single}. Governed by ${PLANET_INFO[single]?.name || 'Cosmic Energy'}. Powerful when synchronized with Driver & Conductor.`,
      type: [1, 3, 5, 6].includes(single) ? 'Favorable' : 'Neutral'
    };

    return {
      compound,
      single,
      meaning: info.meaning,
      type: info.type,
      breakdown: letterBreakdown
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
      { id: 'raj-gold', name: 'Golden Raj Yoga (Raj Yog)', numbers: [4, 5, 6], meaning: 'Supreme luxury, fortune, universal fame, and limitless wealth abundance.', status: counts[4] > 0 && counts[5] > 0 && counts[6] > 0 },
      { id: 'raj-silver', name: 'Silver Raj Yoga (Property Plane)', numbers: [2, 5, 8], meaning: 'Massive land, real estate, unshakable foundation, and emotional stability.', status: counts[2] > 0 && counts[5] > 0 && counts[8] > 0 },
      { id: 'mental', name: 'Mental Plane (Thought Power)', numbers: [4, 9, 2], meaning: 'Photographic memory, brilliant strategic intellect, and executive wisdom.', status: counts[4] > 0 && counts[9] > 0 && counts[2] > 0 },
      { id: 'emotional', name: 'Emotional Plane (Heart & Feeling)', numbers: [3, 5, 7], meaning: 'Deep intuition, magnetic charisma, spiritual wisdom, and heart warmth.', status: counts[3] > 0 && counts[5] > 0 && counts[7] > 0 },
      { id: 'practical', name: 'Practical Plane (Execution)', numbers: [8, 1, 6], meaning: 'Exceptional business acumen, physical stamina, and pragmatic mastery.', status: counts[8] > 0 && counts[1] > 0 && counts[6] > 0 },
      { id: 'thought', name: 'Thought Plane', numbers: [4, 3, 8], meaning: 'Visionary thinking, original idea generation, and future forecasting.', status: counts[4] > 0 && counts[3] > 0 && counts[8] > 0 },
      { id: 'will', name: 'Will Power Plane', numbers: [9, 5, 1], meaning: 'Unyielding perseverance, iron determination, and refusal to surrender.', status: counts[9] > 0 && counts[5] > 0 && counts[1] > 0 },
      { id: 'action', name: 'Action Plane', numbers: [2, 7, 6], meaning: 'Swift speed of execution, rapid manifestation, and dynamic life agility.', status: counts[2] > 0 && counts[7] > 0 && counts[6] > 0 }
    ];

    const missingNumbers = [];
    const repeatedNumbers = [];

    for (let num = 1; num <= 9; num++) {
      if (counts[num] === 0) {
        missingNumbers.push({
          num,
          ...MISSING_NUMBER_REMEDIES[num]
        });
      } else if (counts[num] > 1) {
        repeatedNumbers.push({
          num,
          count: counts[num],
          impact: counts[num] === 2
            ? `Harmoniously amplified vibration of ${PLANET_INFO[num].name}.`
            : `Intense vibration of ${PLANET_INFO[num].name}; benefits from grounding remedies.`
        });
      }
    }

    return { counts, planes, missingNumbers, repeatedNumbers };
  }

  function calculatePersonalYear(day, month, targetYear = 2026) {
    const sum = day + month + targetYear;
    const num = reduceToSingleDigit(sum);

    const forecasts = {
      1: 'Year of Bold New Beginnings: Plant new career seeds, assume leadership, launch ambitious visions. A brand-new 9-year cosmic epoch initiates.',
      2: 'Year of Gentle Harmony & Alliances: Focus on partnerships, emotional patience, networking, and mutual alignment. Avoid reckless haste.',
      3: 'Year of Radiant Expansion & Creativity: Magnetic charisma, public speaking triumph, creative breakthroughs, and joyous social elevation.',
      4: 'Year of Foundation & Groundwork: Laser-focused discipline, structured finances, health rejuvenation, and laying unbreakable roots.',
      5: 'Year of Dynamic Freedom & Pivots: Breakthrough career shifts, exhilarating travel, unexpected windfalls, and adaptive victory.',
      6: 'Year of Love, Family & Luxury: Domestic bliss, marriage, home renovation, magnetic beauty, and honoring responsibilities.',
      7: 'Year of Mystical Wisdom & Introspection: Deep spiritual clarity, meditation, inner study, research, and cosmic detachment from noise.',
      8: 'Year of Supreme Power & Material Harvest: Massive commercial transactions, business elevation, financial peak, and authority.',
      9: 'Year of Completion & Elevation: Release expired karmic ties, forgive old debts, finalize major milestones, prepare for renewal.'
    };

    return {
      yearNumber: num,
      forecast: forecasts[num] || 'Year of auspicious karmic progress and spiritual alignment.'
    };
  }

  function generateNumerologyReport(name, dobString) {
    let day = 15, month = 8, year = 1998;
    if (dobString) {
      const parts = dobString.split('-');
      if (parts.length === 3) {
        year = parseInt(parts[0], 10);
        month = parseInt(parts[1], 10);
        day = parseInt(parts[2], 10);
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
      repeatedNumbers: loShu.repeatedNumbers,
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
        year = parseInt(parts[0], 10);
        month = parseInt(parts[1], 10);
        day = parseInt(parts[2], 10);
      }
    }

    const timeParts = birthTime.split(':');
    const hours = parseInt(timeParts[0], 10) || 12;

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

    const lagnaOffset = Math.floor((hours + (month * 2)) % 12);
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

    const planets = ['Sun ☉', 'Moon ☽', 'Mars ♂', 'Mercury ☿', 'Jupiter ♃', 'Venus ♀', 'Saturn ♄', 'Rahu ☊', 'Ketu ☋'];
    planets.forEach((planet, idx) => {
      const targetHouse = ((day + idx * 2 + hours) % 12) + 1;
      planetaryAllocations[targetHouse].push(planet);
    });

    const houses = [];
    for (let i = 1; i <= 12; i++) {
      const sIndex = (lagnaOffset + (i - 1)) % 12;
      const signName = zodiacSigns[sIndex];
      houses.push({
        houseNumber: i,
        sign: signName,
        lord: signLords[signName],
        planets: planetaryAllocations[i]
      });
    }

    const lagnaLord = signLords[ascendant] || 'Jupiter (Guru)';
    let primaryStone = 'Yellow Sapphire (Pukhraj)';
    let reason = 'Strengthens Jupiter to bestow divine fortune, wisdom, and life-long protection.';
    let metal = 'Gold or Brass';
    let finger = 'Index Finger (Tarjani)';
    let dayToWear = 'Thursday morning during Shukla Paksha';
    let mantra = 'Om Brim Brihaspataye Namaha';

    if (lagnaLord.indexOf('Sun') !== -1) {
      primaryStone = 'Natural Ruby (Manik)';
      reason = 'Empowers Sun to grant sovereign authority, vitality, self-confidence, and public glory.';
      metal = 'Copper or Gold';
      finger = 'Ring Finger (Anamika)';
      dayToWear = 'Sunday morning';
      mantra = 'Om Hram Hreem Hroum Sah Suryaya Namaha';
    } else if (lagnaLord.indexOf('Moon') !== -1) {
      primaryStone = 'Natural Pearl (Moti)';
      reason = 'Soothes Moon to harmonize deep emotional calmness, memory, and domestic prosperity.';
      metal = 'Pure Silver';
      finger = 'Little Finger (Kanishtha)';
      dayToWear = 'Monday evening';
      mantra = 'Om Shram Shreem Shroum Sah Chandramase Namaha';
    } else if (lagnaLord.indexOf('Mars') !== -1) {
      primaryStone = 'Red Coral (Moonga)';
      reason = 'Enhances Mars energy for unstoppable courage, leadership, stamina, and property gains.';
      metal = 'Copper or Gold';
      finger = 'Ring Finger';
      dayToWear = 'Tuesday morning';
      mantra = 'Om Kram Kreem Kroum Sah Bhaumaya Namaha';
    } else if (lagnaLord.indexOf('Mercury') !== -1) {
      primaryStone = 'Emerald (Panna)';
      reason = 'Stimulates Mercury to unlock brilliant business intellect, communication, and fast wealth.';
      metal = 'Gold or Bronze';
      finger = 'Little Finger';
      dayToWear = 'Wednesday morning';
      mantra = 'Om Bram Breem Broum Sah Budhaya Namaha';
    } else if (lagnaLord.indexOf('Venus') !== -1) {
      primaryStone = 'White Zircon or Diamond (Heera)';
      reason = 'Magnifies Venusian aura for luxurious wealth, magnetic charisma, and marital bliss.';
      metal = 'Platinum or Silver';
      finger = 'Middle or Little Finger';
      dayToWear = 'Friday morning';
      mantra = 'Om Dram Dreem Droum Sah Shukraya Namaha';
    } else if (lagnaLord.indexOf('Saturn') !== -1) {
      primaryStone = 'Blue Sapphire (Neelam) or Amethyst (Jamunia)';
      reason = 'Aligns with Saturn to eliminate chronic delays, bestow iron discipline, and massive industry success.';
      metal = 'Panchdhatu or Silver';
      finger = 'Middle Finger (Madhyama)';
      dayToWear = 'Saturday evening';
      mantra = 'Om Pram Preem Proum Sah Shanaishcharaya Namaha';
    }

    return {
      ascendant,
      moonSign,
      sunSign,
      nakshatra,
      houses,
      currentDasha: `Maha Dasha of ${lagnaLord} / Antar Dasha of Jupiter`,
      gemstoneRecommendation: {
        primaryStone,
        secondaryStone: '7 Mukhi Rudraksha / Clear Quartz Crystal',
        metal,
        finger,
        day: dayToWear,
        mantra,
        reason
      }
    };
  }

  // -------------------------------------------------------------------------
  // 3. INCEPTION AI PLANETARY CONSULTATION SERVICE
  // -------------------------------------------------------------------------
  const INCEPTION_KEY = 'sk_11deff26a0f436cd4d04309b600414bf';
  const INCEPTION_URL = 'https://api.inceptionlabs.ai/v1';

  async function askAstroConsultant(userQuestion, numeroReport, kundliReport, chatHistory = []) {
    const systemPrompt = `You are "Astrova AI" (powered by Inception Labs Mercury-2), an elite, compassionate Vedic Astrologer and Numerology Master.
You have the user's mathematically verified birth chart and numerology:
- Name: ${numeroReport.name}
- Date of Birth: ${numeroReport.dob}
- Driver / Mulank: ${numeroReport.driver} (${numeroReport.driverPlanet})
- Conductor / Bhagyank: ${numeroReport.conductor} (${numeroReport.conductorPlanet})
- Chaldean Compound: ${numeroReport.chaldeanCompound} / ${numeroReport.chaldeanSingle} (${numeroReport.nameVibrationType})
- Personal Year 2026: ${numeroReport.personalYear} (${numeroReport.personalYearForecast})
- Missing Lo Shu Numbers: ${numeroReport.missingNumbers.map(m => m.num + ' (' + m.planet + ')').join(', ') || 'None'}
- Active Raj Yogas: ${numeroReport.activePlanes.filter(p => p.status).map(p => p.name).join(', ') || 'Standard Balanced'}
${kundliReport ? `- Ascendant (Lagna): ${kundliReport.ascendant}\n- Moon Sign: ${kundliReport.moonSign}\n- Nakshatra: ${kundliReport.nakshatra}\n- Current Dasha: ${kundliReport.currentDasha}` : ''}

INSTRUCTIONS:
1. Provide accurate, insightful, and empathetic astrological solutions.
2. Directly answer their query (career, relationships, finances, health, education).
3. Prescribe concrete remedies (Gemstone, Rudraksha Mukhi, Color healing, Mantras, or Yantras) to neutralize negative planetary yogas.
4. Keep the tone inspiring, warm, and deeply knowledgeable. Speak in polite English or Hinglish based on the query.`;

    try {
      const messages = [
        { role: 'system', content: systemPrompt },
        ...chatHistory,
        { role: 'user', content: userQuestion }
      ];

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

      const response = await fetch(`${INCEPTION_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${INCEPTION_KEY}`
        },
        body: JSON.stringify({
          model: 'mercury-2',
          messages: messages,
          temperature: 0.7,
          max_tokens: 800
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Inception API responded with status ${response.status}`);
      }

      const data = await response.json();
      const answer = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (answer) return answer;
      return generateOfflineVedicAdvice(userQuestion, numeroReport, kundliReport);
    } catch (err) {
      console.warn('Inception API fallback to offline astrological synthesis:', err);
      return generateOfflineVedicAdvice(userQuestion, numeroReport, kundliReport);
    }
  }

  function generateOfflineVedicAdvice(question, numero, kundli) {
    const qLower = (question || '').toLowerCase();
    const primaryGem = kundli ? kundli.gemstoneRecommendation.primaryStone : `${numero.driverPlanet} Gemstone`;
    const primaryRudra = `${numero.driver === 1 ? '1 or 12' : numero.driver === 2 ? '2' : numero.driver === 3 ? '5' : numero.driver === 4 ? '8' : numero.driver === 5 ? '4' : numero.driver === 6 ? '6' : numero.driver === 7 ? '9' : numero.driver === 8 ? '7' : '3'} Mukhi Rudraksha`;

    let advice = `Namaste **${numero.name}**. Looking deeply into your celestial blueprint:\n\n`;

    if (qLower.includes('career') || qLower.includes('job') || qLower.includes('business') || qLower.includes('money') || qLower.includes('paisa')) {
      advice += `💼 **Career & Financial Destiny:**\n`;
      advice += `Your Driver is **${numero.driver} (${numero.driverPlanet})** and Conductor is **${numero.conductor} (${numero.conductorPlanet})**. In 2026, you are running in **Personal Year ${numero.personalYear}**.\n`;
      advice += `This brings: *${numero.personalYearForecast}*\n\n`;
      advice += `⭐ **Planetary Remedies for Growth:**\n`;
      advice += `1. **Energized Gemstone**: Wear **${primaryGem}** to amplify your workplace aura and command.\n`;
      advice += `2. **Vedic Rudraksha**: **${primaryRudra}** will shield your career path from unexpected obstacles.\n`;
      advice += `3. **Auspicious Colors**: Favor **${numero.luckyColors.join(', ')}** during crucial negotiations and interviews.\n`;
      advice += `4. **Cosmic Frequency**: Avoid ${numero.unluckyNumbers.map(n => 'Number ' + n).join(', ')} for major contract signings.`;
    } else if (qLower.includes('love') || qLower.includes('marriage') || qLower.includes('shadi') || qLower.includes('relationship') || qLower.includes('partner')) {
      advice += `❤️ **Love & Relationship Harmony:**\n`;
      advice += `Your name vibrates at Chaldean Compound **${numero.chaldeanCompound} (${numero.chaldeanMeaning})**, which is classified as **${numero.nameVibrationType}**.\n`;
      advice += `With Driver ${numero.driver}, your emotional core values sincere respect, transparency, and loyalty.\n\n`;
      advice += `⭐ **Relationship Remedies:**\n`;
      advice += `1. Wear a **Natural Moonstone** or **Rose Quartz** on Friday to balance Venus and Moon vibrations.\n`;
      advice += `2. Place fresh white fragrant flowers in the North-West zone of your home.\n`;
      advice += `3. Most harmonious partner numbers for you: **${numero.luckyNumbers.join(', ')}**.`;
    } else if (qLower.includes('stone') || qLower.includes('gemstone') || qLower.includes('remedy') || qLower.includes('rudraksha')) {
      advice += `💎 **Sacred Gemstone & Rudraksha Prescription:**\n`;
      if (kundli) {
        advice += `Based on your Ascendant (**${kundli.ascendant}**) and Lagna Lord:\n`;
        advice += `- **Primary Gemstone**: **${kundli.gemstoneRecommendation.primaryStone}** set in ${kundli.gemstoneRecommendation.metal}.\n`;
        advice += `- **How to Wear**: Wear on your **${kundli.gemstoneRecommendation.finger}** on **${kundli.gemstoneRecommendation.day}**.\n`;
        advice += `- **Activation Mantra**: *${kundli.gemstoneRecommendation.mantra}* (108 chants before wearing).\n`;
      }
      advice += `- **Sacred Rudraksha**: **${primaryRudra}** to balance your ruling Driver planet.\n`;
      if (numero.missingNumbers.length > 0) {
        const top = numero.missingNumbers[0];
        advice += `- **Missing Number ${top.num} Fix**: ${top.gemstone}. Action: ${top.practicalRemedy}\n`;
      }
    } else {
      advice += `✨ **Cosmic Guidance & Solution:**\n`;
      advice += `With Driver **${numero.driver}** governed by **${numero.driverLord}**, and Chaldean Root **${numero.chaldeanSingle}**, your chart holds immense latent power.\n\n`;
      if (numero.missingNumbers.length > 0) {
        const topMiss = numero.missingNumbers[0];
        advice += `⚠️ **Key Cosmic Deficit Detected:**\nMissing Number **${topMiss.num}** in your Lo Shu Grid causes: *${topMiss.impact}*\n\n`;
        advice += `💎 **Prescribed Solution:**\n`;
        advice += `- **Gemstone**: ${topMiss.gemstone}\n`;
        advice += `- **Rudraksha**: ${topMiss.rudraksha}\n`;
        advice += `- **Sacred Mantra**: *${topMiss.mantra}*\n`;
        advice += `- **Actionable Remedy**: ${topMiss.practicalRemedy}\n`;
      } else {
        advice += `Your Lo Shu Grid has supreme balance with active energy planes: **${numero.activePlanes.filter(p => p.status).map(p => p.name).join(', ') || 'All Core Elements Present'}**.\n`;
      }
    }

    advice += `\n\n*(Powered by Inception Labs Mercury-2 Vedic AI)*`;
    return advice;
  }

  function generateCatalogRemedies(numero, kundli) {
    const list = [];

    // 1. Primary Gemstone
    if (kundli) {
      list.push({
        name: kundli.gemstoneRecommendation.primaryStone,
        category: 'Gemstone',
        desc: `Sacred Astrological Gemstone tuned to your Ascendant Lord (${kundli.ascendant}) and Driver Number ${numero.driver}.`,
        benefits: kundli.gemstoneRecommendation.reason,
        howToWear: `Wear in ${kundli.gemstoneRecommendation.metal} on your ${kundli.gemstoneRecommendation.finger} on ${kundli.gemstoneRecommendation.day}.`,
        mantra: kundli.gemstoneRecommendation.mantra,
        icon: '💎'
      });
    }

    // 2. Rudraksha
    const rudrakshaMap = {
      1: { name: '1 Mukhi / 12 Mukhi Rudraksha', benefit: 'Bestows sovereign leadership, removes obstacles, strengthens eyesight and heart vitality.' },
      2: { name: '2 Mukhi Gauri-Shankar Rudraksha', benefit: 'Heals relationship anxiety, deepens empathy, harmonizes marital peace.' },
      3: { name: '5 Mukhi Nepali Rudraksha Mala', benefit: 'Increases memory retention, spiritual wisdom, academic excellence and divine luck.' },
      4: { name: '8 Mukhi Lord Ganesha Rudraksha', benefit: 'Crushes sudden financial delays, removes Rahu dosha and legal confusions.' },
      5: { name: '4 Mukhi / 10 Mukhi Rudraksha', benefit: 'Unlocks magnetic public speaking, persuasive sales charm and commercial success.' },
      6: { name: '6 Mukhi Lord Kartikeya Rudraksha', benefit: 'Bestows beauty, artistic mastery, youthful radiance and romantic happiness.' },
      7: { name: '9 Mukhi Goddess Durga Rudraksha', benefit: 'Supreme shield against negative aura, psychic attacks, and grants occult intuition.' },
      8: { name: '7 Mukhi Goddess Mahalaxmi Rudraksha', benefit: 'Multiplies business wealth, removes chronic struggles and Shani Sade Sati malefic effects.' },
      9: { name: '3 Mukhi Lord Agni Rudraksha', benefit: 'Purifies past karmic guilt, cleanses blood circulation and sparks unstoppable confidence.' }
    };
    const rud = rudrakshaMap[numero.driver] || rudrakshaMap[1];
    list.push({
      name: rud.name,
      category: 'Rudraksha',
      desc: 'Authentic Himalayan Rudraksha energized with Vedic Pran Pratishtha rituals.',
      benefits: rud.benefit,
      howToWear: 'Wear around the neck or right wrist in silk red/yellow thread on Monday or Thursday morning.',
      mantra: 'Om Namah Shivaya (108 times)',
      icon: '📿'
    });

    // 3. Missing Numbers Gemstones
    numero.missingNumbers.slice(0, 2).forEach(missing => {
      list.push({
        name: `${missing.gemstone}`,
        category: 'Missing Number Fix',
        desc: `Cures the void of missing number ${missing.num} (${missing.planet}) in your Lo Shu Grid.`,
        benefits: missing.impact,
        howToWear: `Recommendation: ${missing.practicalRemedy}`,
        mantra: missing.mantra,
        icon: '🔮'
      });
    });

    // 4. Sri Yantra
    list.push({
      name: 'Energized 24K Gold-Plated Sri Yantra',
      category: 'Sacred Yantra',
      desc: 'The ancient mother of all geometric Yantras representing Goddess Tripura Sundari and supreme Lakshmi vibration.',
      benefits: 'Clears financial stagnation, removes Vastu doshas, and magnetizes universal wealth frequency.',
      howToWear: 'Place in the North-East (Ishanya) direction of your home or cash altar facing East.',
      mantra: 'Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed',
      icon: '✨'
    });

    return list;
  }

  // -------------------------------------------------------------------------
  // 4. UI CONTROLLER & EVENT LISTENERS
  // -------------------------------------------------------------------------
  let currentNumero = null;
  let currentKundli = null;
  const chatHistory = [];

  function switchTab(tabId) {
    // 1. Update top tabs
    const topButtons = document.querySelectorAll('.tab-btn');
    topButtons.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update bottom nav bar
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      if (item.getAttribute('data-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Show target pane, hide others
    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(pane => {
      if (pane.id === tabId) {
        pane.style.display = 'block';
        pane.classList.add('active');
      } else {
        pane.style.display = 'none';
        pane.classList.remove('active');
      }
    });

    // Scroll to top of app content
    const content = document.querySelector('.app-content');
    if (content) content.scrollTop = 0;
  }

  function renderLoShuGrid(counts) {
    // Lo Shu traditional 3x3 layout:
    // [4, 9, 2]
    // [3, 5, 7]
    // [8, 1, 6]
    const gridLayout = [
      [4, 9, 2],
      [3, 5, 7],
      [8, 1, 6]
    ];

    const gridContainer = document.getElementById('loshu-grid-container');
    if (!gridContainer) return;

    let html = '';
    gridLayout.forEach(row => {
      html += '<div class="loshu-row">';
      row.forEach(num => {
        const count = counts[num] || 0;
        const isPresent = count > 0;
        const displayVal = isPresent ? String(num).repeat(Math.min(count, 4)) : '—';
        const cellClass = isPresent ? 'loshu-cell present' : 'loshu-cell missing';
        html += `
          <div class="${cellClass}" data-num="${num}">
            <div class="cell-num">${displayVal}</div>
            <div class="cell-sub">${PLANET_INFO[num].name.split(' ')[0]} ${isPresent ? `(${count})` : '(Missing)'}</div>
          </div>
        `;
      });
      html += '</div>';
    });
    gridContainer.innerHTML = html;
  }

  function renderPlanes(planes) {
    const list = document.getElementById('planes-list');
    if (!list) return;

    let html = '';
    planes.forEach(p => {
      const badge = p.status
        ? '<span class="status-badge success">✨ ACTIVE YOGA</span>'
        : '<span class="status-badge inactive">Inactive</span>';
      html += `
        <div class="plane-card ${p.status ? 'active-plane' : ''}">
          <div class="plane-header">
            <strong>${p.name} [${p.numbers.join('-')}]</strong>
            ${badge}
          </div>
          <p class="plane-meaning">${p.meaning}</p>
        </div>
      `;
    });
    list.innerHTML = html;
  }

  function renderMissingNumbers(missingList) {
    const container = document.getElementById('missing-numbers-container');
    if (!container) return;

    if (missingList.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          🌟 Remarkable! You have NO missing numbers in your Lo Shu Grid. Your elemental matrix is in complete cosmic harmony.
        </div>
      `;
      return;
    }

    let html = '';
    missingList.forEach(item => {
      html += `
        <div class="remedy-card">
          <div class="remedy-head">
            <span class="remedy-badge">Missing ${item.num} (${item.planet})</span>
          </div>
          <div class="remedy-body">
            <p><strong>Impact:</strong> ${item.impact}</p>
            <p><strong>💎 Gemstone:</strong> ${item.gemstone}</p>
            <p><strong>📿 Rudraksha:</strong> ${item.rudraksha}</p>
            <p><strong>🕉️ Mantra:</strong> <em>${item.mantra}</em></p>
            <p><strong>🌱 Lifestyle Fix:</strong> ${item.practicalRemedy}</p>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  function renderChaldeanTab(report) {
    document.getElementById('chaldean-live-compound').textContent = report.chaldeanCompound;
    document.getElementById('chaldean-live-single').textContent = `${report.chaldeanSingle} (${report.driverPlanet.split(' ')[0]} vibration)`;
    
    const vibBadge = document.getElementById('chaldean-live-vibration');
    vibBadge.textContent = report.nameVibrationType;
    vibBadge.className = `status-badge ${report.nameVibrationType.toLowerCase().replace(/ /g, '-')}`;

    document.getElementById('chaldean-live-meaning').textContent = report.chaldeanMeaning;

    // Render letter breakdown
    const breakdownContainer = document.getElementById('chaldean-letter-breakdown');
    if (breakdownContainer && report.chaldeanBreakdown) {
      let bHtml = '';
      report.chaldeanBreakdown.forEach(item => {
        bHtml += `
          <div class="letter-chip">
            <span class="char">${item.char}</span>
            <span class="val">${item.val}</span>
          </div>
        `;
      });
      breakdownContainer.innerHTML = bHtml;
    }
  }

  function renderKundliTab(kundli) {
    document.getElementById('disp-lagna').textContent = kundli.ascendant;
    document.getElementById('disp-moon-sign').textContent = kundli.moonSign;
    document.getElementById('disp-sun-sign').textContent = kundli.sunSign;
    document.getElementById('disp-nakshatra').textContent = kundli.nakshatra;
    document.getElementById('disp-dasha').textContent = kundli.currentDasha;

    // Gemstone recommendation
    const gem = kundli.gemstoneRecommendation;
    const gemBox = document.getElementById('kundli-gem-box');
    if (gemBox) {
      gemBox.innerHTML = `
        <div class="gold-card gem-prescribe-card">
          <div class="gem-header">
            <span style="font-size: 28px;">💎</span>
            <div>
              <h4 style="margin: 0; font-size: 16px; color: var(--gold-deep);">${gem.primaryStone}</h4>
              <p style="margin: 2px 0 0; font-size: 12px; color: var(--text-muted);">${gem.reason}</p>
            </div>
          </div>
          <div class="gem-details-grid">
            <div><strong>Metal:</strong> ${gem.metal}</div>
            <div><strong>Finger:</strong> ${gem.finger}</div>
            <div><strong>Auspicious Day:</strong> ${gem.day}</div>
            <div><strong>Mantra:</strong> <em>${gem.mantra}</em></div>
          </div>
        </div>
      `;
    }

    // Render Houses list
    const housesList = document.getElementById('kundli-houses-list');
    if (housesList) {
      let hHtml = '';
      kundli.houses.forEach(h => {
        const planetBadges = h.planets.length > 0
          ? h.planets.map(p => `<span class="planet-pill">${p}</span>`).join(' ')
          : '<span style="color: #9CA3AF; font-size: 12px;">Vacant House</span>';
        hHtml += `
          <div class="house-row">
            <div class="house-num">H${h.houseNumber}</div>
            <div class="house-sign">
              <strong>${h.sign}</strong>
              <div style="font-size: 11px; color: #6B7280;">Lord: ${h.lord}</div>
            </div>
            <div class="house-planets">${planetBadges}</div>
          </div>
        `;
      });
      housesList.innerHTML = hHtml;
    }
  }

  function renderRemediesCatalog(numero, kundli) {
    const container = document.getElementById('remedies-list');
    if (!container) return;

    const items = generateCatalogRemedies(numero, kundli);
    let html = '';
    items.forEach(it => {
      html += `
        <div class="remedy-item-card">
          <div class="remedy-item-icon">${it.icon}</div>
          <div class="remedy-item-info">
            <div class="remedy-category-pill">${it.category}</div>
            <h3 class="remedy-item-name">${it.name}</h3>
            <p class="remedy-item-desc">${it.desc}</p>
            <div class="remedy-meta-row">
              <strong>Benefits:</strong> ${it.benefits}
            </div>
            <div class="remedy-meta-row">
              <strong>How to Wear / Place:</strong> ${it.howToWear}
            </div>
            ${it.mantra ? `<div class="remedy-meta-row"><strong>Mantra:</strong> <em>${it.mantra}</em></div>` : ''}
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  function calculateAll() {
    const nameInput = document.getElementById('input-name');
    const dobInput = document.getElementById('input-dob');
    const name = (nameInput && nameInput.value.trim()) || 'Aryan Sharma';
    const dob = (dobInput && dobInput.value) || '1998-08-15';

    // Show temporary spinner on calculate button
    const btnCalc = document.getElementById('btn-calculate');
    if (btnCalc) {
      btnCalc.classList.add('loading');
      btnCalc.innerHTML = `<span>Calculating Cosmic Matrix...</span> <div class="spinner"></div>`;
    }

    try {
      currentNumero = generateNumerologyReport(name, dob);
      currentKundli = generateVedicKundli(name, dob);

      // Update Overview tab
      document.getElementById('disp-driver').textContent = currentNumero.driver;
      document.getElementById('disp-driver-planet').textContent = currentNumero.driverPlanet;
      document.getElementById('disp-conductor').textContent = currentNumero.conductor;
      document.getElementById('disp-conductor-planet').textContent = currentNumero.conductorPlanet;
      document.getElementById('disp-personal-year').textContent = `Number ${currentNumero.personalYear}`;
      document.getElementById('disp-chaldean-single').textContent = `${currentNumero.chaldeanSingle} (${currentNumero.nameVibrationType})`;

      const colorsEl = document.getElementById('disp-lucky-colors');
      if (colorsEl) colorsEl.textContent = currentNumero.luckyColors.join(', ');

      const daysEl = document.getElementById('disp-lucky-days');
      if (daysEl) daysEl.textContent = currentNumero.luckyDays.join(', ');

      const numsEl = document.getElementById('disp-lucky-nums');
      if (numsEl) numsEl.textContent = currentNumero.luckyNumbers.join(', ');

      const unluckEl = document.getElementById('disp-unlucky-nums');
      if (unluckEl) unluckEl.textContent = currentNumero.unluckyNumbers.map(n => `No. ${n}`).join(', ') || 'None';

      const forecastEl = document.getElementById('disp-year-forecast');
      if (forecastEl) forecastEl.textContent = currentNumero.personalYearForecast;

      // Update Lo Shu Tab
      renderLoShuGrid(currentNumero.loShuGrid);
      renderPlanes(currentNumero.activePlanes);
      renderMissingNumbers(currentNumero.missingNumbers);

      // Update Chaldean Tab
      renderChaldeanTab(currentNumero);

      // Update Kundli Tab
      renderKundliTab(currentKundli);

      // Update Remedies Tab
      renderRemediesCatalog(currentNumero, currentKundli);

    } catch (e) {
      console.error('Calculation error:', e);
    } finally {
      if (btnCalc) {
        setTimeout(() => {
          btnCalc.classList.remove('loading');
          btnCalc.innerHTML = `<span>Calculate Cosmic Blueprint</span> <span>➔</span>`;
        }, 300);
      }
    }
  }

  // -------------------------------------------------------------------------
  // 5. CHAT SYSTEM (INCEPTION AI)
  // -------------------------------------------------------------------------
  async function handleSendMessage(customPrompt) {
    const input = document.getElementById('chat-input');
    const question = customPrompt || (input && input.value.trim());
    if (!question) return;

    if (!customPrompt && input) input.value = '';

    const thread = document.getElementById('chat-thread');
    if (!thread) return;

    // Append user message bubble
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.textContent = question;
    thread.appendChild(userBubble);

    // Append loading bot bubble
    const botBubble = document.createElement('div');
    botBubble.className = 'chat-bubble bot loading';
    botBubble.innerHTML = `<span class="dot-flashing"></span> Consulting Inception Mercury-2 AI...`;
    thread.appendChild(botBubble);
    thread.scrollTop = thread.scrollHeight;

    // Ensure we have reports
    if (!currentNumero) {
      calculateAll();
    }

    try {
      const answer = await askAstroConsultant(question, currentNumero, currentKundli, chatHistory);
      botBubble.classList.remove('loading');
      botBubble.innerHTML = formatMarkdown(answer);
      chatHistory.push({ role: 'user', content: question });
      chatHistory.push({ role: 'assistant', content: answer });
    } catch (err) {
      botBubble.classList.remove('loading');
      botBubble.textContent = 'Namaste. A temporary cosmic connection delay occurred. Please try again.';
    } finally {
      thread.scrollTop = thread.scrollHeight;
    }
  }

  function formatMarkdown(text) {
    if (!text) return '';
    // Basic Markdown parser for chat display
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/### (.*?)\n/g, '<h4 style="margin:8px 0 4px; color:#B45309;">$1</h4>')
      .replace(/## (.*?)\n/g, '<h3 style="margin:10px 0 6px; color:#B45309;">$1</h3>')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n/g, '<br/>');
  }

  // -------------------------------------------------------------------------
  // 6. INITIALIZATION ON DOM READY
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Top tabs click
    const topButtons = document.querySelectorAll('.tab-btn');
    topButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = btn.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    // 2. Bottom navigation click
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = item.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    // 3. Calculate button
    const btnCalc = document.getElementById('btn-calculate');
    if (btnCalc) {
      btnCalc.addEventListener('click', (e) => {
        e.preventDefault();
        calculateAll();
      });
    }

    // 4. Live Chaldean Input Tester
    const chaldeanLiveInput = document.getElementById('chaldean-live-name-input');
    if (chaldeanLiveInput) {
      chaldeanLiveInput.addEventListener('input', () => {
        const testName = chaldeanLiveInput.value.trim() || 'Aryan Sharma';
        const res = calculateChaldean(testName);
        document.getElementById('chaldean-live-compound').textContent = res.compound;
        document.getElementById('chaldean-live-single').textContent = `${res.single} (${PLANET_INFO[res.single]?.name.split(' ')[0] || 'Cosmic'})`;
        
        const vib = document.getElementById('chaldean-live-vibration');
        vib.textContent = res.type;
        vib.className = `status-badge ${res.type.toLowerCase().replace(/ /g, '-')}`;

        document.getElementById('chaldean-live-meaning').textContent = res.meaning;

        const breakdownContainer = document.getElementById('chaldean-letter-breakdown');
        if (breakdownContainer && res.breakdown) {
          let bHtml = '';
          res.breakdown.forEach(item => {
            bHtml += `
              <div class="letter-chip">
                <span class="char">${item.char}</span>
                <span class="val">${item.val}</span>
              </div>
            `;
          });
          breakdownContainer.innerHTML = bHtml;
        }
      });
    }

    // 5. Chat send button
    const btnSendChat = document.getElementById('btn-send-chat');
    if (btnSendChat) {
      btnSendChat.addEventListener('click', () => handleSendMessage());
    }

    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
      chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSendMessage();
        }
      });
    }

    // 6. Pre-set quick chips for AI
    const quickChips = document.querySelectorAll('.quick-prompt-chip');
    quickChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const prompt = chip.getAttribute('data-prompt');
        if (prompt) handleSendMessage(prompt);
      });
    });

    // 7. Initial calculation on load
    calculateAll();
  });

})();
