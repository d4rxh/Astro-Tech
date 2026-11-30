/**
 * Inception AI Planetary Consultation & Remedy Engine
 * Uses Inception Labs Mercury-2 Diffusion LLM / OpenAI-compatible endpoint
 * Provides deep astrological remedies: Gemstones, Rudraksha, Yantras & Rituals
 */

import { NumerologyReport, KundliReport } from './astrology';

export interface InceptionChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface RemedyItem {
  name: string;
  category: 'Gemstone' | 'Rudraksha' | 'Yantra' | 'Vedic Remedy' | 'Color & Diet';
  description: string;
  benefits: string;
  howToWearOrUse: string;
  imageIcon: string;
  affiliateOrShopLink?: string;
}

export class InceptionAstrologyService {
  private apiKey: string;
  private endpoint: string;
  private model: string;

  constructor(
    apiKey: string = 'sk_11deff26a0f436cd4d04309b600414bf',
    endpoint: string = 'https://api.inceptionlabs.ai/v1',
    model: string = 'mercury-2'
  ) {
    this.apiKey = apiKey;
    this.endpoint = endpoint;
    this.model = model;
  }

  public setApiKey(key: string) {
    this.apiKey = key;
  }

  /**
   * Generates instant personalized remedies based on Driver, Conductor & Missing numbers
   */
  public generateCatalogRemedies(numero: NumerologyReport, kundli?: KundliReport): RemedyItem[] {
    const remedies: RemedyItem[] = [];

    // 1. Driver/Conductor Primary Gemstone
    if (kundli) {
      remedies.push({
        name: kundli.gemstoneRecommendation.primaryStone,
        category: 'Gemstone',
        description: `Sacred Astrological Gemstone tuned to your Ascendant Lord (${kundli.ascendant}) and Driver Number ${numero.driver}.`,
        benefits: kundli.gemstoneRecommendation.reason,
        howToWearOrUse: `Wear in ${kundli.gemstoneRecommendation.metal} on your ${kundli.gemstoneRecommendation.finger} on ${kundli.gemstoneRecommendation.day}. Chant: "${kundli.gemstoneRecommendation.mantra}".`,
        imageIcon: '💎'
      });
    }

    // 2. Rudraksha based on Driver / Conductor
    const rudrakshaMap: { [key: number]: { name: string; benefit: string } } = {
      1: { name: '1 Mukhi / 12 Mukhi Rudraksha', benefit: 'Bestows royal leadership, removes obstacles, strengthens eyesight and heart vitality.' },
      2: { name: '2 Mukhi Gauri-Shankar Rudraksha', benefit: 'Heals relationship anxiety, deepens empathy, harmonizes marital peace.' },
      3: { name: '5 Mukhi Nepali Rudraksha Mala', benefit: 'Increases memory retention, spiritual wisdom, academic excellence and divine luck.' },
      4: { name: '8 Mukhi Lord Ganesha Rudraksha', benefit: 'Crushes sudden financial delays, removes Rahu dosha and legal confusions.' },
      5: { name: '4 Mukhi / 10 Mukhi Rudraksha', benefit: 'Unlocks magnetic public speaking, persuasive sales charm and commercial success.' },
      6: { name: '6 Mukhi Lord Kartikeya Rudraksha', benefit: 'Bestows beauty, artistic mastery, youthful radiance and romantic happiness.' },
      7: { name: '9 Mukhi Goddess Durga Rudraksha', benefit: 'Supreme shield against negative aura, psychic attacks, and grants occult intuition.' },
      8: { name: '7 Mukhi Goddess Mahalaxmi Rudraksha', benefit: 'Multiplies business wealth, removes chronic struggles and Shani Sade Sati malefic effects.' },
      9: { name: '3 Mukhi Lord Agni Rudraksha', benefit: 'Purifies past karmic guilt, cleanses blood circulation and sparks unstoppable confidence.' }
    };

    const dRudra = rudrakshaMap[numero.driver] || rudrakshaMap[1];
    remedies.push({
      name: dRudra.name,
      category: 'Rudraksha',
      description: `Authentic Himalayan Rudraksha energized with Vedic Pran Pratishtha.`,
      benefits: dRudra.benefit,
      howToWearOrUse: 'Wear around the neck or right wrist in silk red/yellow thread on Monday or Thursday morning.',
      imageIcon: '📿'
    });

    // 3. Remedies for Top Missing Numbers in Lo Shu Grid
    numero.missingNumbers.slice(0, 2).forEach(missing => {
      remedies.push({
        name: `${missing.gemstone} (${missing.planet} Fix)`,
        category: 'Gemstone',
        description: `Addresses missing number ${missing.num} in your Lo Shu Grid.`,
        benefits: missing.impact,
        howToWearOrUse: `Mantra: ${missing.mantra}. Recommendation: ${missing.practicalRemedy}`,
        imageIcon: '🔮'
      });
    });

    // 4. Sri Yantra / Kuber Yantra for Financial Abundance
    remedies.push({
      name: 'Energized 24K Gold-Plated Sri Yantra',
      category: 'Yantra',
      description: 'The ancient mother of all geometric Yantras representing Goddess Tripura Sundari.',
      benefits: 'Clears financial stagnation, removes Vastu doshas, and magnetizes universal wealth frequency.',
      howToWearOrUse: 'Place in the North-East (Ishanya) direction of your home or cash box facing East.',
      imageIcon: '✨'
    });

    return remedies;
  }

  /**
   * Ask Inception Labs Mercury-2 LLM any Astro-Numerology Question
   */
  public async askAstroConsultant(
    userQuestion: string,
    numeroReport: NumerologyReport,
    kundliReport?: KundliReport,
    chatHistory: InceptionChatMessage[] = []
  ): Promise<string> {
    const systemPrompt = `You are "Astrova AI" (powered by Inception Labs Mercury-2 architecture), a world-renowned, compassionate, and precise Vedic Astrologer and Numerology Master.
You have the user's mathematically verified birth chart and numerology:

USER DATA:
- Name: ${numeroReport.name}
- Date of Birth: ${numeroReport.dob}
- Driver / Mulank (Ruling Core): ${numeroReport.driver} (${numeroReport.driverPlanet})
- Conductor / Bhagyank (Destiny Path): ${numeroReport.conductor} (${numeroReport.conductorPlanet})
- Chaldean Compound Vibration: ${numeroReport.chaldeanCompound} / ${numeroReport.chaldeanSingle} (${numeroReport.nameVibrationType})
- Personal Year 2026: ${numeroReport.personalYear} (${numeroReport.personalYearForecast})
- Missing Lo Shu Numbers: ${numeroReport.missingNumbers.map(m => m.num + ' (' + m.planet + ')').join(', ') || 'None'}
- Active Raj Yoga Planes: ${numeroReport.activePlanes.filter(p => p.status).map(p => p.name).join(', ') || 'Standard Balanced'}
${kundliReport ? `- Ascendant (Lagna): ${kundliReport.ascendant}\n- Moon Sign (Rashi): ${kundliReport.moonSign}\n- Nakshatra: ${kundliReport.nakshatra}\n- Current Dasha: ${kundliReport.currentDasha}` : ''}

INSTRUCTIONS:
1. Provide deep, accurate, empathetic astrological answers tailored specifically to their Driver/Conductor and Lo Shu Grid.
2. Directly answer their query (career, love, finances, health, family, spiritual growth).
3. Always suggest concrete practical remedies (Specific Gemstone, Rudraksha Mukhi, Color healing, Mantras, or behavioral changes) to heal their planetary alignments.
4. Keep the tone uplifting, deeply knowledgeable, spiritual, and authoritative. Speak in clean English or Hindi/Hinglish depending on user input.`;

    // If no API Key is provided by user yet, return intelligent Vedic analysis synthesized offline
    if (!this.apiKey) {
      return this.generateOfflineIntelligentAdvice(userQuestion, numeroReport, kundliReport);
    }

    try {
      const messages: InceptionChatMessage[] = [
        { role: 'system', content: systemPrompt },
        ...chatHistory,
        { role: 'user', content: userQuestion }
      ];

      const response = await fetch(`${this.endpoint}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          temperature: 0.7,
          max_tokens: 800
        })
      });

      if (!response.ok) {
        throw new Error(`Inception API responded with status ${response.status}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || this.generateOfflineIntelligentAdvice(userQuestion, numeroReport, kundliReport);
    } catch (err) {
      console.warn('Inception API fallback to offline astrological synthesis:', err);
      return this.generateOfflineIntelligentAdvice(userQuestion, numeroReport, kundliReport);
    }
  }

  /**
   * Offline High-Accuracy Astrological Reasoning Engine
   */
  private generateOfflineIntelligentAdvice(question: string, numero: NumerologyReport, kundli?: KundliReport): string {
    const qLower = question.toLowerCase();
    const primaryGem = kundli ? kundli.gemstoneRecommendation.primaryStone : `${numero.driverPlanet} Gemstone`;
    const primaryRudra = `${numero.driver === 1 ? '1 or 12' : numero.driver === 2 ? '2' : numero.driver === 3 ? '5' : numero.driver === 4 ? '8' : numero.driver === 5 ? '4' : numero.driver === 6 ? '6' : numero.driver === 7 ? '9' : numero.driver === 8 ? '7' : '3'} Mukhi Rudraksha`;

    let advice = `Namaste ${numero.name}. Looking deeply into your celestial blueprint:\n\n`;

    // Topic Routing
    if (qLower.includes('career') || qLower.includes('job') || qLower.includes('business') || qLower.includes('paisa') || qLower.includes('money')) {
      advice += `💼 **Career & Financial Destiny:**\n`;
      advice += `Your Driver is **${numero.driver} (${numero.driverPlanet})** and Conductor is **${numero.conductor} (${numero.conductorPlanet})**. In 2026, you are running in **Personal Year ${numero.personalYear}**.\n`;
      advice += `This brings ${numero.personalYearForecast}\n\n`;
      advice += `⭐ **Planetary Remedies:**\n`;
      advice += `1. **Gemstone**: Wear **${primaryGem}** to strengthen your career authority.\n`;
      advice += `2. **Rudraksha**: **${primaryRudra}** will shield your workplace and remove unexpected obstacles.\n`;
      advice += `3. **Color Tuning**: Favor **${numero.luckyColors.join(', ')}** for important deals and interviews. Avoid ${numero.unluckyNumbers.map(n => 'Number ' + n).join(', ')}.`;
    } else if (qLower.includes('love') || qLower.includes('marriage') || qLower.includes('shadi') || qLower.includes('relationship') || qLower.includes('partner')) {
      advice += `❤️ **Love & Relationship Harmony:**\n`;
      advice += `Your name vibrates at Chaldean Compound **${numero.chaldeanCompound} (${numero.chaldeanMeaning})**, which is **${numero.nameVibrationType}**.\n`;
      advice += `Your emotional plane shows that with Driver ${numero.driver}, you seek deep mutual respect and loyalty.\n\n`;
      advice += `⭐ **Relationship Remedies:**\n`;
      advice += `1. Wear a **Natural Moonstone** or **Rose Quartz** on Friday to heal Venusian & Moon vibrations.\n`;
      advice += `2. Keep fresh white flowers in the North-West corner of your bedroom.\n`;
      advice += `3. Most compatible partner numbers for you: **${numero.luckyNumbers.join(', ')}**.`;
    } else {
      advice += `✨ **Cosmic Guidance & Solution:**\n`;
      advice += `With Driver **${numero.driver}** governed by **${numero.driverLord}**, and Chaldean Root **${numero.chaldeanSingle}**, your planetary matrix holds great latent power.\n\n`;
      if (numero.missingNumbers.length > 0) {
        const topMiss = numero.missingNumbers[0];
        advice += `⚠️ **Key Cosmic Imbalance Detected:**\nMissing Number **${topMiss.num}** in your Lo Shu Grid causes ${topMiss.impact}\n\n`;
        advice += `💎 **Recommended Solution:**\n- **Gemstone / Crystal**: ${topMiss.gemstone}\n- **Rudraksha**: ${topMiss.rudraksha}\n- **Daily Mantra**: *${topMiss.mantra}*\n- **Actionable Remedy**: ${topMiss.practicalRemedy}\n`;
      } else {
        advice += `Your Lo Shu Grid has exceptional balance with active energy planes: **${numero.activePlanes.filter(p => p.status).map(p => p.name).join(', ') || 'All Core Elements Present'}**.\n`;
      }
    }

    advice += `\n\n*(Tip: You can add your personal Inception API key in Settings to unlock deep live streaming AI consultations).*`;
    return advice;
  }
}
