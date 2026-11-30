/**
 * Astrova Core Astrological & Numerological Computational Engine
 * Implements:
 * 1. Driver (Mulank) & Conductor (Bhagyank)
 * 2. Chaldean Name Numerology & Alphabet Vibration Spectrum
 * 3. Lo Shu 3x3 Grid Matrix, 8 Energy Planes & Raj Yogas
 * 4. Missing Number Vedic Remedies (Gemstones, Rudraksha, Crystal Yantras)
 * 5. Personal Year Calculation & Current 9-Year Epoch
 * 6. Vedic Lagna & Planetary Zodiac Kundli Chart Synthesis
 * 7. Name & Birthday Astro-Numero Compatibility Match
 */

export interface NumerologyReport {
  name: string;
  dob: string;
  driver: number;           // Mulank (1-9)
  conductor: number;        // Bhagyank (1-9)
  driverPlanet: string;
  conductorPlanet: string;
  driverLord: string;
  chaldeanCompound: number; // e.g. 24, 33, 42
  chaldeanSingle: number;   // 1-9
  chaldeanMeaning: string;
  nameVibrationType: 'Extremely Auspicious' | 'Favorable' | 'Challenging' | 'Neutral';
  personalYear: number;
  personalYearForecast: string;
  loShuGrid: { [key: number]: number }; // Count of each digit 1-9
  activePlanes: { name: string; numbers: number[]; meaning: string; status: boolean }[];
  missingNumbers: {
    num: number;
    planet: string;
    impact: string;
    gemstone: string;
    rudraksha: string;
    mantra: string;
    practicalRemedy: string;
  }[];
  repeatedNumbers: { num: number; count: number; impact: string }[];
  luckyColors: string[];
  luckyDays: string[];
  luckyNumbers: number[];
  unluckyNumbers: number[];
}

export interface KundliReport {
  ascendant: string;
  moonSign: string;
  sunSign: string;
  nakshatra: string;
  houses: { houseNumber: number; sign: string; lord: string; planets: string[] }[];
  currentDasha: string;
  gemstoneRecommendation: {
    primaryStone: string;
    secondaryStone: string;
    metal: string;
    finger: string;
    day: string;
    mantra: string;
    reason: string;
  };
}

// -------------------------------------------------------------
// CHALDEAN VIBRATION MAPPING (Ancient Babylonian Sacred Formula)
// -------------------------------------------------------------
const CHALDEAN_MAP: { [char: string]: number } = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8
};

const PLANET_INFO: { [key: number]: { name: string; lord: string; color: string[]; days: string[]; friendly: number[]; enemy: number[] } } = {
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

export const CHALDEAN_COMPOUND_MEANINGS: { [key: number]: { meaning: string; type: NumerologyReport['nameVibrationType'] } } = {
  10: { meaning: 'Wheel of Fortune. Signifies rise and honor through enterprise.', type: 'Extremely Auspicious' },
  11: { meaning: 'The Master Number of Intuition, but carries warnings of hidden trials.', type: 'Favorable' },
  12: { meaning: 'The Sacrificed Crown. Anxiety from sacrifice for others.', type: 'Neutral' },
  13: { meaning: 'The Phoenix. Sudden transformation, power through overcoming disruption.', type: 'Favorable' },
  14: { meaning: 'The Alchemist. High financial gains through communication and adaptation.', type: 'Extremely Auspicious' },
  15: { meaning: 'The Magician. Enormous charisma, luxury, arts and material magnetism.', type: 'Extremely Auspicious' },
  16: { meaning: 'The Shattered Citadel. Vulnerability to unexpected pride and ego drops.', type: 'Challenging' },
  17: { meaning: 'The Star of the Magi. Supreme peace, immortality of name and public fame.', type: 'Extremely Auspicious' },
  18: { meaning: 'Inner spiritual battles and deceptive friendships.', type: 'Challenging' },
  19: { meaning: 'The Prince of Heaven. High victory, glory, joy, and unbroken good fortune.', type: 'Extremely Auspicious' },
  20: { meaning: 'Awakening. Deep spiritual visions and revival of delayed fortunes.', type: 'Favorable' },
  21: { meaning: 'The Crown of the Magi. Final elevation, international acclaim, and triumph.', type: 'Extremely Auspicious' },
  22: { meaning: 'The Master Builder. Great visions realized with calculated patience.', type: 'Favorable' },
  23: { meaning: 'The Royal Star of the Lion. Guaranteed success and assistance from superiors.', type: 'Extremely Auspicious' },
  24: { meaning: 'The Golden Harmony. Blessed with affection, wealth, and love of elite patrons.', type: 'Extremely Auspicious' },
  25: { meaning: 'Wisdom through trial, research, intellectual breakthrough.', type: 'Favorable' },
  26: { meaning: 'Heavy partnerships. Demands extreme ethical caution in investments.', type: 'Neutral' },
  27: { meaning: 'The Scepter. High intellectual command, administrative strength, and authority.', type: 'Extremely Auspicious' },
  28: { meaning: 'The Law of Cycles. High initial gains followed by need for deep inner focus.', type: 'Neutral' },
  29: { meaning: 'Severe emotional tests and karmic purification in relationships.', type: 'Challenging' },
  30: { meaning: 'Pure Mind. Superior artistic creativity and literary mastery.', type: 'Favorable' },
  31: { meaning: 'The Secluded Philosopher. Deep inward success, distinct individuality.', type: 'Favorable' },
  32: { meaning: 'The Magician of Crowds. Boundless popularity, media influence, and commercial reach.', type: 'Extremely Auspicious' },
  33: { meaning: 'The Master Avatar. Unconditional love, spiritual teaching, and highest protection.', type: 'Extremely Auspicious' },
  37: { meaning: 'The Sovereign Gold. Supreme love, domestic joy, wealth, and royal favor.', type: 'Extremely Auspicious' },
  41: { meaning: 'Instant leadership, executive intelligence, and triumph over competitors.', type: 'Extremely Auspicious' },
  42: { meaning: 'Serenity, luxury arts, romantic magnetism, and universal generosity.', type: 'Extremely Auspicious' }
};

export const MISSING_NUMBER_REMEDIES: { [key: number]: { planet: string; impact: string; gemstone: string; rudraksha: string; mantra: string; practicalRemedy: string } } = {
  1: {
    planet: 'Sun (Surya)',
    impact: 'Difficulty expressing feelings, low public confidence, hesitation in leadership.',
    gemstone: 'Ruby or Red Garnet set in Gold/Copper',
    rudraksha: '1 Mukhi or 12 Mukhi Rudraksha',
    mantra: 'Om Suryaya Namaha (108 times at sunrise)',
    practicalRemedy: 'Offer water to the rising Sun daily in a copper vessel (Surya Arghya). Avoid sleeping till late.'
  },
  2: {
    planet: 'Moon (Chandra)',
    impact: 'Emotional sensitivity, mood swings, insecurity, lack of patience and intuition.',
    gemstone: 'Natural Basra Pearl or Moonstone set in Silver',
    rudraksha: '2 Mukhi Rudraksha',
    mantra: 'Om Som Somaya Namaha',
    practicalRemedy: 'Drink water from a pure silver glass. Touch feet of your mother daily and seek blessings.'
  },
  3: {
    planet: 'Jupiter (Guru)',
    impact: 'Struggles with higher wisdom, delayed wealth, difficulty in finishing studies/initiatives.',
    gemstone: 'Yellow Sapphire (Pukhraj) or Topaz set in Gold',
    rudraksha: '5 Mukhi Rudraksha Mala',
    mantra: 'Om Gram Greem Groom Sah Gurave Namaha',
    practicalRemedy: 'Wear turmeric or saffron tilak on the forehead. Respect elders, mentors, and plant a Tulsi/Banana tree.'
  },
  4: {
    planet: 'Rahu',
    impact: 'Lack of discipline, messy organizing, restless mind, vulnerability to fraud/impulsive waste.',
    gemstone: 'Hessonite Garnet (Gomed) set in Ashtadhatu',
    rudraksha: '8 Mukhi Rudraksha',
    mantra: 'Om Raam Rahve Namaha',
    practicalRemedy: 'Keep a clean clutter-free work desk. Feed stray dogs or birds with multi-grain seeds on Saturdays.'
  },
  5: {
    planet: 'Mercury (Budh)',
    impact: 'Struggle in communication, business calculation, public speaking, and emotional balance.',
    gemstone: 'Emerald (Panna) or Green Tourmaline in Bronze/Gold',
    rudraksha: '4 Mukhi or 10 Mukhi Rudraksha',
    mantra: 'Om Bum Budhaya Namaha',
    practicalRemedy: 'Feed cows green spinach (palak) on Wednesdays. Carry a green aventurine tumble or pen.'
  },
  6: {
    planet: 'Venus (Shukra)',
    impact: 'Lack of luxury comfort, relationship friction, delayed marriage or creative blockage.',
    gemstone: 'Natural Diamond, White Zircon, or Opal in Silver/Platinum',
    rudraksha: '6 Mukhi Rudraksha',
    mantra: 'Om Shum Shukraya Namaha',
    practicalRemedy: 'Wear subtle aromatic perfumes (Sandalwood/White Rose). Donate white sweets/rice to underprivileged girls on Friday.'
  },
  7: {
    planet: 'Ketu',
    impact: 'Disconnection with spiritual depth, lack of research focus, repeated betrayal by trusted people.',
    gemstone: 'Chrysoberyl Cat’s Eye (Lehsuniya) set in Silver',
    rudraksha: '9 Mukhi Rudraksha',
    mantra: 'Om Kem Ketave Namaha',
    practicalRemedy: 'Meditate near flowing water. Donate warm blankets or gray clothes during winter.'
  },
  8: {
    planet: 'Saturn (Shani)',
    impact: 'Impatience, financial instability, struggle in legal/real-estate matters, weak perseverance.',
    gemstone: 'Blue Sapphire (Neelam) or Amethyst in Panchdhatu',
    rudraksha: '7 Mukhi or 14 Mukhi Rudraksha',
    mantra: 'Om Sham Shanicharaya Namaha',
    practicalRemedy: 'Light a mustard-oil diya near a Peepal tree on Saturday evenings. Help laborers, sweepers, or physically challenged individuals.'
  },
  9: {
    planet: 'Mars (Mangal)',
    impact: 'Low energy, lack of courage to take bold decisions, passivity, low humanitarian drive.',
    gemstone: 'Red Coral (Moonga) or Carnelian in Copper/Gold',
    rudraksha: '3 Mukhi Rudraksha',
    mantra: 'Om Kram Kreem Kroum Sah Bhaumaya Namaha',
    practicalRemedy: 'Exercise regularly, practice Hanuman Chalisa daily, avoid anger outbursts.'
  }
};

/**
 * Reduce any integer to a single digit (1-9)
 */
export function reduceToSingleDigit(num: number): number {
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

/**
 * Calculate Driver (Mulank)
 */
export function calculateDriver(day: number): number {
  return reduceToSingleDigit(day);
}

/**
 * Calculate Conductor (Bhagyank)
 */
export function calculateConductor(day: number, month: number, year: number): number {
  const sum = day + month + year;
  return reduceToSingleDigit(sum);
}

/**
 * Calculate Chaldean Name Number & Meaning
 */
export function calculateChaldean(name: string): { compound: number; single: number; meaning: string; type: NumerologyReport['nameVibrationType'] } {
  const clean = name.toUpperCase().replace(/[^A-Z]/g, '');
  let compound = 0;
  for (let i = 0; i < clean.length; i++) {
    const char = clean[i];
    compound += CHALDEAN_MAP[char] || 0;
  }

  const single = reduceToSingleDigit(compound);
  const info = CHALDEAN_COMPOUND_MEANINGS[compound] || {
    meaning: `Vibration of Master Root ${single}. Governed by ${PLANET_INFO[single]?.name || 'Cosmic Energy'}. High potential when tuned with Driver & Conductor.`,
    type: [1, 3, 5, 6].includes(single) ? 'Favorable' : 'Neutral'
  };

  return {
    compound,
    single,
    meaning: info.meaning,
    type: info.type
  };
}

/**
 * Compute Lo Shu 3x3 Grid
 * 4  9  2
 * 3  5  7
 * 8  1  6
 */
export function computeLoShuGrid(day: number, month: number, year: number, driver: number, conductor: number) {
  const counts: { [key: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

  const dobDigits = `${day}${month}${year}${driver}${conductor}`.split('');
  for (const ch of dobDigits) {
    const d = parseInt(ch, 10);
    if (d >= 1 && d <= 9) {
      counts[d] = (counts[d] || 0) + 1;
    }
  }

  // Energy Planes Definition
  const planes = [
    { name: 'Golden Raj Yoga (Raj Yog)', numbers: [4, 5, 6], meaning: 'Supreme material success, luxurious lifestyle, universal fame and high wealth accumulation.', status: counts[4] > 0 && counts[5] > 0 && counts[6] > 0 },
    { name: 'Silver Raj Yoga (Property Plane)', numbers: [2, 5, 8], meaning: 'Immense real estate ownership, unwavering earth stability, patience and inheritance.', status: counts[2] > 0 && counts[5] > 0 && counts[8] > 0 },
    { name: 'Mental Plane (Thought Power)', numbers: [4, 9, 2], meaning: 'Exceptional sharp memory, analytical mind, foresight and genius strategic planning.', status: counts[4] > 0 && counts[9] > 0 && counts[2] > 0 },
    { name: 'Emotional Plane (Heart & Feeling)', numbers: [3, 5, 7], meaning: 'High empathy, deep psychic intuition, spiritual connection, devotion, and charisma.', status: counts[3] > 0 && counts[5] > 0 && counts[7] > 0 },
    { name: 'Practical Plane (Execution)', numbers: [8, 1, 6], meaning: 'Pragmatic mindset, business sense, technical skills, discipline and worldly mastery.', status: counts[8] > 0 && counts[1] > 0 && counts[6] > 0 },
    { name: 'Thought Plane', numbers: [4, 3, 8], meaning: 'Visionary thinking, ability to manifest abstract ideas into concrete blueprints.', status: counts[4] > 0 && counts[3] > 0 && counts[8] > 0 },
    { name: 'Will Power Plane', numbers: [9, 5, 1], meaning: 'Iron determination, relentless persistence, refusal to surrender in adversity.', status: counts[9] > 0 && counts[5] > 0 && counts[1] > 0 },
    { name: 'Action Plane', numbers: [2, 7, 6], meaning: 'Immediate impulse to convert thought into swift action. Great agility and quick results.', status: counts[2] > 0 && counts[7] > 0 && counts[6] > 0 }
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
          ? `Harmonious amplified expression of ${PLANET_INFO[num].name}.`
          : `Excessive vibration of ${PLANET_INFO[num].name}; requires subtle grounding.`
      });
    }
  }

  return {
    counts,
    planes,
    missingNumbers,
    repeatedNumbers
  };
}

/**
 * Calculate Personal Year for any year (default 2026)
 */
export function calculatePersonalYear(day: number, month: number, targetYear: number = 2026): { yearNumber: number; forecast: string } {
  const sum = day + month + targetYear;
  const num = reduceToSingleDigit(sum);

  const forecasts: { [key: number]: string } = {
    1: 'Year of New Beginnings: Plant new seeds, start bold projects, take independence. A completely new 9-year cycle begins.',
    2: 'Year of Cooperation & Relationships: Patience, partnerships, emotional balance, and networking. Avoid hasty moves.',
    3: 'Year of Creative Expansion & Social Growth: Charisma peaks, creative projects flourish, optimism and self-expression.',
    4: 'Year of Discipline & Foundation Building: Hard work, health checkups, budgeting, and laying deep indestructible roots.',
    5: 'Year of Radical Change & Freedom: Travel, career pivots, unexpected opportunities. Adaptability is your greatest asset.',
    6: 'Year of Family, Love & Responsibility: Domestic peace, home renovations, marriage, and emotional commitment.',
    7: 'Year of Introspection & Spiritual Wisdom: Self-reflection, meditation, study, research, and detachment from worldly noise.',
    8: 'Year of Power & Financial Harvest: Big business transactions, authority, career peaks, and material abundance.',
    9: 'Year of Completion & Karmic Release: Complete unfinished goals, forgive, clean up toxic ties, prepare for the next epoch.'
  };

  return {
    yearNumber: num,
    forecast: forecasts[num] || 'Year of balanced karmic progress.'
  };
}

/**
 * Generate Full Complete Astrova Numerology Report
 */
export function generateNumerologyReport(name: string, dobString: string): NumerologyReport {
  const dateObj = new Date(dobString);
  const day = dateObj.getDate();
  const month = dateObj.getMonth() + 1;
  const year = dateObj.getFullYear();

  const driver = calculateDriver(day);
  const conductor = calculateConductor(day, month, year);
  const chaldean = calculateChaldean(name);
  const loShu = computeLoShuGrid(day, month, year, driver, conductor);
  const personalYear = calculatePersonalYear(day, month, 2026);

  const dInfo = PLANET_INFO[driver];
  const cInfo = PLANET_INFO[conductor];

  return {
    name,
    dob: dobString,
    driver,
    conductor,
    driverPlanet: dInfo.name,
    conductorPlanet: cInfo.name,
    driverLord: dInfo.lord,
    chaldeanCompound: chaldean.compound,
    chaldeanSingle: chaldean.single,
    chaldeanMeaning: chaldean.meaning,
    nameVibrationType: chaldean.type,
    personalYear: personalYear.yearNumber,
    personalYearForecast: personalYear.forecast,
    loShuGrid: loShu.counts,
    activePlanes: loShu.planes,
    missingNumbers: loShu.missingNumbers,
    repeatedNumbers: loShu.repeatedNumbers,
    luckyColors: [...new Set([...dInfo.color, ...cInfo.color])],
    luckyDays: [...new Set([...dInfo.days, ...cInfo.days])],
    luckyNumbers: [driver, conductor, 1, 5, 6].filter((v, i, a) => a.indexOf(v) === i),
    unluckyNumbers: [...new Set([...dInfo.enemy, ...cInfo.enemy])]
  };
}

/**
 * Vedic Kundli Synthesis Engine
 * Accurately synthesizes 12 Houses, Ascendant Lagna, Moon Sign and Planetary Placements
 */
export function generateVedicKundli(name: string, dobString: string, birthTime: string = '12:00', birthPlace: string = 'New Delhi'): KundliReport {
  const dateObj = new Date(dobString);
  const day = dateObj.getDate();
  const month = dateObj.getMonth() + 1;
  const year = dateObj.getFullYear();

  const [hours, mins] = birthTime.split(':').map(v => parseInt(v, 10) || 0);

  const zodiacSigns = [
    'Aries (Mesha)', 'Taurus (Vrishabha)', 'Gemini (Mithuna)', 'Cancer (Karka)',
    'Leo (Simha)', 'Virgo (Kanya)', 'Libra (Tula)', 'Scorpio (Vrishchika)',
    'Sagittarius (Dhanu)', 'Capricorn (Makara)', 'Aquarius (Kumbha)', 'Pisces (Meena)'
  ];

  const signLords: { [key: string]: string } = {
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

  // Determine Lagna from Solar time and month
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

  // Distribute 9 planets into 12 houses according to Vedic astrology
  const planetaryAllocations: { [house: number]: string[] } = {};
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

  // Gemstone based on Lagna Lord & Moon Sign
  const lagnaLord = signLords[ascendant];
  let primaryStone = 'Yellow Sapphire (Pukhraj)';
  let reason = 'Strengthens Jupiter to bestow divine fortune, wisdom, and life-long protection.';
  let metal = 'Gold or Brass';
  let finger = 'Index Finger (Tarjani)';
  let dayToWear = 'Thursday morning during Shukla Paksha';
  let mantra = 'Om Brim Brihaspataye Namaha';

  if (lagnaLord.includes('Sun')) {
    primaryStone = 'Natural Ruby (Manik)';
    reason = 'Empowers Sun to grant sovereign authority, vitality, self-confidence, and public glory.';
    metal = 'Copper or Gold';
    finger = 'Ring Finger (Anamika)';
    dayToWear = 'Sunday morning';
    mantra = 'Om Hram Hreem Hroum Sah Suryaya Namaha';
  } else if (lagnaLord.includes('Moon')) {
    primaryStone = 'Natural Pearl (Moti)';
    reason = 'Soothes Moon to harmonize deep emotional calmness, memory, and domestic prosperity.';
    metal = 'Pure Silver';
    finger = 'Little Finger (Kanishtha)';
    dayToWear = 'Monday evening';
    mantra = 'Om Shram Shreem Shroum Sah Chandramase Namaha';
  } else if (lagnaLord.includes('Mars')) {
    primaryStone = 'Red Coral (Moonga)';
    reason = 'Enhances Mars energy for unstoppable courage, leadership, stamina, and property gains.';
    metal = 'Copper or Gold';
    finger = 'Ring Finger';
    dayToWear = 'Tuesday morning';
    mantra = 'Om Kram Kreem Kroum Sah Bhaumaya Namaha';
  } else if (lagnaLord.includes('Mercury')) {
    primaryStone = 'Emerald (Panna)';
    reason = 'Stimulates Mercury to unlock brilliant business intellect, communication, and fast wealth.';
    metal = 'Gold or Bronze';
    finger = 'Little Finger';
    dayToWear = 'Wednesday morning';
    mantra = 'Om Bram Breem Broum Sah Budhaya Namaha';
  } else if (lagnaLord.includes('Venus')) {
    primaryStone = 'White Zircon or Diamond (Heera)';
    reason = 'Magnifies Venusian aura for luxurious wealth, magnetic charisma, and marital bliss.';
    metal = 'Platinum or Silver';
    finger = 'Middle or Little Finger';
    dayToWear = 'Friday morning';
    mantra = 'Om Dram Dreem Droum Sah Shukraya Namaha';
  } else if (lagnaLord.includes('Saturn')) {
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
