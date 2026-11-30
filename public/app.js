import { generateNumerologyReport, generateVedicKundli, calculateChaldean } from '../src/engine/astrology.js';
import { InceptionAstrologyService } from '../src/engine/inceptionAi.js';

(() => {
  'use strict';

  let currentNumero = null;
  let currentKundli = null;
  const INCEPTION_KEY = 'sk_11deff26a0f436cd4d04309b600414bf';
  const INCEPTION_URL = 'https://api.inceptionlabs.ai/v1';
  const aiService = new InceptionAstrologyService(INCEPTION_KEY, INCEPTION_URL, 'mercury-2');

  // Tab switching
  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');

  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.style.display = 'none');

      btn.classList.add('active');
      const target = document.getElementById(btn.getAttribute('data-tab'));
      if (target) target.style.display = 'block';
    });
  });

  function calculateAndRender() {
    const name = document.getElementById('input-name').value || 'Aryan Sharma';
    const dob = document.getElementById('input-dob').value || '1998-08-15';

    currentNumero = generateNumerologyReport(name, dob);
    currentKundli = generateVedicKundli(name, dob);

    // 1. Overview Tab
    document.getElementById('disp-driver').textContent = currentNumero.driver;
    document.getElementById('disp-driver-planet').textContent = currentNumero.driverPlanet;
    document.getElementById('disp-conductor').textContent = currentNumero.conductor;
    document.getElementById('disp-conductor-planet').textContent = currentNumero.conductorPlanet;
    document.getElementById('disp-personal-year').textContent = `Number ${currentNumero.personalYear}`;
    document.getElementById('disp-chaldean-single').textContent = `${currentNumero.chaldeanSingle} (${currentNumero.nameVibrationType})`;
    document.getElementById('disp-lucky-colors').textContent = currentNumero.luckyColors.join(', ');
    document.getElementById('disp-lucky-days').textContent = currentNumero.luckyDays.join(', ');
    document.getElementById('disp-lucky-numbers').textContent = currentNumero.luckyNumbers.join(', ');
    document.getElementById('disp-unlucky-numbers').textContent = currentNumero.unluckyNumbers.join(', ') || 'None';

    // 2. Lo Shu Grid Tab
    for (let i = 1; i <= 9; i++) {
      const cell = document.getElementById(`cell-${i}`);
      const count = currentNumero.loShuGrid[i] || 0;
      if (cell) {
        if (count > 0) {
          cell.className = 'loshu-cell present';
          cell.querySelector('.cell-count').textContent = count > 1 ? `x${count}` : '';
        } else {
          cell.className = 'loshu-cell missing';
          cell.querySelector('.cell-count').textContent = '—';
        }
      }
    }

    // Active Planes
    const planesList = document.getElementById('loshu-planes-list');
    planesList.innerHTML = '';
    currentNumero.activePlanes.forEach(plane => {
      const div = document.createElement('div');
      div.className = `plane-item ${plane.status ? 'active' : ''}`;
      div.innerHTML = `
        <div>
          <strong>${plane.name} (${plane.numbers.join('-')})</strong>
          <p style="font-size: 11px; margin-top: 2px; color: inherit;">${plane.meaning}</p>
        </div>
        <span>${plane.status ? '✨ Active' : 'Inactive'}</span>
      `;
      planesList.appendChild(div);
    });

    // Missing Numbers
    const missingList = document.getElementById('loshu-missing-list');
    missingList.innerHTML = '';
    if (currentNumero.missingNumbers.length === 0) {
      missingList.innerHTML = '<p style="font-size: 13px; color: #16A34A; font-weight: 600;">✨ All 9 numbers present! Blessed balanced matrix.</p>';
    } else {
      currentNumero.missingNumbers.forEach(m => {
        const div = document.createElement('div');
        div.className = 'remedy-card';
        div.innerHTML = `
          <div class="remedy-icon">⚡</div>
          <div class="remedy-body">
            <h4>Missing Number ${m.num} (${m.planet})</h4>
            <p><strong>Impact:</strong> ${m.impact}</p>
            <p><strong>Gemstone / Crystal:</strong> ${m.gemstone}</p>
            <p><strong>Rudraksha:</strong> ${m.rudraksha}</p>
            <span class="remedy-tag">${m.mantra}</span>
          </div>
        `;
        missingList.appendChild(div);
      });
    }

    // 3. Chaldean Live Testing
    renderChaldean(name);

    // 4. Vedic Kundli Tab
    document.getElementById('kundli-ascendant').textContent = currentKundli.ascendant;
    document.getElementById('kundli-moon').textContent = currentKundli.moonSign;
    document.getElementById('kundli-sun').textContent = currentKundli.sunSign;
    document.getElementById('kundli-nakshatra').textContent = currentKundli.nakshatra;

    const kundliHouses = document.getElementById('kundli-houses-container');
    kundliHouses.innerHTML = '';
    currentKundli.houses.forEach(h => {
      const houseDiv = document.createElement('div');
      houseDiv.className = 'kundli-house';
      houseDiv.innerHTML = `
        <div class="kundli-house-no">H${h.houseNumber} (${h.sign.split(' ')[0]})</div>
        <div class="kundli-planets">${h.planets.join(' ') || '—'}</div>
      `;
      kundliHouses.appendChild(houseDiv);
    });

    const gemBox = document.getElementById('kundli-gem-recommendation');
    gemBox.innerHTML = `
      <div class="remedy-card">
        <div class="remedy-icon">💎</div>
        <div class="remedy-body">
          <h4>${currentKundli.gemstoneRecommendation.primaryStone}</h4>
          <p>${currentKundli.gemstoneRecommendation.reason}</p>
          <p><strong>Metal & Finger:</strong> ${currentKundli.gemstoneRecommendation.metal} on ${currentKundli.gemstoneRecommendation.finger}</p>
          <span class="remedy-tag">${currentKundli.gemstoneRecommendation.day}</span>
        </div>
      </div>
    `;

    // 5. Remedies Tab
    const remediesList = document.getElementById('remedies-list');
    remediesList.innerHTML = '';
    const catalog = aiService.generateCatalogRemedies(currentNumero, currentKundli);
    catalog.forEach(item => {
      const div = document.createElement('div');
      div.className = 'remedy-card';
      div.innerHTML = `
        <div class="remedy-icon">${item.imageIcon}</div>
        <div class="remedy-body">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h4>${item.name}</h4>
            <span class="remedy-tag">${item.category}</span>
          </div>
          <p style="margin: 4px 0;">${item.description}</p>
          <p style="font-size: 11px; color: var(--gold-deep); font-weight: 600;">How to use: ${item.howToWearOrUse}</p>
        </div>
      `;
      remediesList.appendChild(div);
    });
  }

  function renderChaldean(name) {
    const ch = calculateChaldean(name);
    document.getElementById('chaldean-compound-num').textContent = ch.compound;
    document.getElementById('chaldean-vibration-badge').textContent = ch.type;
    document.getElementById('chaldean-compound-desc').textContent = ch.meaning;
  }

  // Bind Calculate button
  document.getElementById('btn-calculate').addEventListener('click', calculateAndRender);

  // Live Chaldean input
  document.getElementById('input-chaldean-test').addEventListener('input', (e) => {
    renderChaldean(e.target.value);
  });

  // AI Chat Room
  const chatThread = document.getElementById('chat-thread');
  const chatInput = document.getElementById('chat-input');
  const btnSend = document.getElementById('btn-send-chat');

  async function sendAiMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Append User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-bubble user';
    userMsg.textContent = text;
    chatThread.appendChild(userMsg);
    chatInput.value = '';
    chatThread.scrollTop = chatThread.scrollHeight;

    // Loading indicator
    const botLoading = document.createElement('div');
    botLoading.className = 'chat-bubble bot';
    botLoading.textContent = 'Consulting planetary positions and Mercury-2 matrix...';
    chatThread.appendChild(botLoading);
    chatThread.scrollTop = chatThread.scrollHeight;

    const answer = await aiService.askAstroConsultant(text, currentNumero, currentKundli);
    botLoading.innerHTML = answer.replace(/\n/g, '<br/>');
    chatThread.scrollTop = chatThread.scrollHeight;
  }

  btnSend.addEventListener('click', sendAiMessage);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendAiMessage();
  });

  // Settings for Inception API
  document.getElementById('btn-open-settings').addEventListener('click', () => {
    const key = prompt('Enter your Inception Labs API Key (Optional for live LLM streaming):');
    if (key !== null) {
      aiService.setApiKey(key.trim());
      alert('Inception API Key configured!');
    }
  });

  // Initialize immediately
  calculateAndRender();
})();
