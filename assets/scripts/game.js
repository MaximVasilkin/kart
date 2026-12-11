(async () => {
  'use strict';

  const performanceMode = new URLSearchParams(location.search).get('perf');
  if (performanceMode === '1' || performanceMode === 'fixed') {
    await import('./performance-report.js?v=mobile-v1').catch(() => {});
  }
  const report = window.performanceReport;

  const svgToUri = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());

  const FALLBACK_DRIVER_HAPPY = svgToUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 330">
      <path d="M35 330 C35 235, 65 200, 140 200 C215 200, 245 235, 245 330 Z" fill="#b91c1c" stroke="#1e293b" stroke-width="5"/>
      <g stroke="#7f1d1d" stroke-width="8" opacity="0.55">
        <line x1="75" y1="210" x2="65" y2="330"/><line x1="115" y1="200" x2="115" y2="330"/>
        <line x1="165" y1="200" x2="165" y2="330"/><line x1="205" y1="210" x2="215" y2="330"/>
        <line x1="42" y1="245" x2="238" y2="245"/><line x1="36" y1="285" x2="244" y2="285"/>
      </g>
      <rect x="120" y="164" width="40" height="44" rx="12" fill="#f7b78c" stroke="#1e293b" stroke-width="4"/>
      <ellipse cx="86" cy="122" rx="11" ry="15" fill="#f2a679" stroke="#1e293b" stroke-width="4"/>
      <ellipse cx="194" cy="122" rx="11" ry="15" fill="#f2a679" stroke="#1e293b" stroke-width="4"/>
      <path d="M90 80 C90 42, 190 42, 190 80 L188 134 C186 164, 165 182, 140 182 C115 182, 94 164, 92 134 Z" fill="#f7b78c" stroke="#1e293b" stroke-width="5"/>
      <path d="M84 88 C74 52, 102 22, 142 18 C174 14, 198 42, 194 88 C184 62, 164 56, 140 58 C114 58, 96 66, 84 88 Z" fill="#5c3317" stroke="#1e293b" stroke-width="5"/>
      <path d="M94 134 C98 168, 118 180, 140 180 C162 180, 182 168, 186 134 C174 148, 158 153, 140 153 C122 153, 106 148, 94 134 Z" fill="#6b4226" opacity="0.28"/>
      <circle cx="118" cy="110" r="6" fill="#1e293b"/><circle cx="162" cy="110" r="6" fill="#1e293b"/>
      <path d="M104 94 Q118 87 130 94 M150 94 Q162 87 176 94" fill="none" stroke="#4a2c18" stroke-width="5" stroke-linecap="round"/>
      <path d="M116 142 Q140 165 164 142 Z" fill="#fff" stroke="#1e293b" stroke-width="4"/>
      <rect x="74" y="275" width="44" height="38" rx="14" fill="#f7b78c" stroke="#1e293b" stroke-width="4"/>
      <rect x="162" y="275" width="44" height="38" rx="14" fill="#f7b78c" stroke="#1e293b" stroke-width="4"/>
    </svg>
  `);

  const FALLBACK_DRIVER_SURPRISE = svgToUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 330">
      <path d="M35 330 C35 235, 65 200, 140 200 C215 200, 245 235, 245 330 Z" fill="#b91c1c" stroke="#1e293b" stroke-width="5"/>
      <g stroke="#7f1d1d" stroke-width="8" opacity="0.55">
        <line x1="75" y1="210" x2="65" y2="330"/><line x1="115" y1="200" x2="115" y2="330"/>
        <line x1="165" y1="200" x2="165" y2="330"/><line x1="205" y1="210" x2="215" y2="330"/>
        <line x1="42" y1="245" x2="238" y2="245"/><line x1="36" y1="285" x2="244" y2="285"/>
      </g>
      <circle cx="105" cy="255" r="24" fill="#1f2937" opacity="0.45"/>
      <rect x="120" y="164" width="40" height="44" rx="12" fill="#f7b78c" stroke="#1e293b" stroke-width="4"/>
      <path d="M90 80 C90 42, 190 42, 190 80 L188 134 C186 164, 165 182, 140 182 C115 182, 94 164, 92 134 Z" fill="#f7b78c" stroke="#1e293b" stroke-width="5"/>
      <path d="M74 88 L62 56 L92 64 L96 30 L122 50 L144 16 L160 48 L194 34 L188 68 L206 84 C182 60, 108 58, 74 88 Z" fill="#5c3317" stroke="#1e293b" stroke-width="4"/>
      <circle cx="152" cy="76" r="14" fill="#1e293b" opacity="0.45"/>
      <circle cx="108" cy="144" r="12" fill="#1e293b" opacity="0.4"/>
      <circle cx="170" cy="138" r="11" fill="#1e293b" opacity="0.4"/>
      <circle cx="116" cy="112" r="11" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="164" cy="112" r="11" fill="#fff" stroke="#1e293b" stroke-width="3"/>
      <circle cx="116" cy="112" r="5" fill="#1e293b"/><circle cx="164" cy="112" r="5" fill="#1e293b"/>
      <ellipse cx="140" cy="150" rx="14" ry="10" fill="#7f1d1d" stroke="#1e293b" stroke-width="3.5"/>
    </svg>
  `);

  const FALLBACK_CHASSIS = svgToUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 355">
      <path d="M135 125 L135 28 C135 14, 240 14, 240 28 L240 125" fill="none" stroke="#92400e" stroke-width="26" stroke-linecap="round"/>
      <path d="M135 125 L135 28 C135 14, 240 14, 240 28 L240 125" fill="none" stroke="#d97706" stroke-width="14" stroke-linecap="round"/>
      <ellipse cx="362" cy="86" rx="52" ry="44" transform="rotate(-18 362 86)" fill="none" stroke="#27272a" stroke-width="16"/>
      <line x1="362" y1="90" x2="396" y2="165" stroke="#52525b" stroke-width="18" stroke-linecap="round"/>
      <path d="M62 248 L62 175 L105 112 L225 112 L270 198 L368 198 L405 145 L510 145 L625 215 L635 292 L465 295 C455 232, 345 232, 335 295 L205 295 C195 232, 85 232, 75 295 L32 292 L32 248 Z"
        fill="#dc2626" stroke="#1e293b" stroke-width="8" stroke-linejoin="round"/>
      <path d="M425 148 L495 148 L565 205 L495 205 Z" fill="#fbbf24" opacity="0.9"/>
      <path d="M162 82 L278 82 L305 198 L162 198 Z" fill="#573b26" stroke="#1e293b" stroke-width="6" stroke-linejoin="round"/>
      <rect x="8" y="135" width="76" height="36" rx="14" transform="rotate(24 46 153)" fill="#a8a29e" stroke="#1e293b" stroke-width="6"/>
      <rect x="425" y="275" width="225" height="38" rx="12" fill="#9ca3af" stroke="#1e293b" stroke-width="7"/>
      <circle cx="465" cy="216" r="28" fill="#fef08a" stroke="#475569" stroke-width="10"/>
      <circle cx="606" cy="212" r="24" fill="#fef08a" stroke="#475569" stroke-width="9"/>
    </svg>
  `);

  const FALLBACK_ENGINEER = svgToUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 240">
      <rect width="220" height="240" fill="#bae6fd"/>
      <path d="M22 240 C26 184, 58 164, 110 164 C162 164, 194 184, 198 240 Z" fill="#b91c1c" stroke="#1e293b" stroke-width="4"/>
      <path d="M58 168 L74 240 M162 168 L146 240" stroke="#fbbf24" stroke-width="14" stroke-linecap="round"/>
      <rect x="93" y="138" width="34" height="34" rx="10" fill="#f7b78c" stroke="#1e293b" stroke-width="3.5"/>
      <path d="M69 78 C69 50, 151 50, 151 78 L150 116 C149 140, 130 155, 110 155 C90 155, 71 140, 70 116 Z" fill="#f7b78c" stroke="#1e293b" stroke-width="4"/>
      <circle cx="91" cy="99" r="4.8" fill="#1e293b"/>
      <circle cx="129" cy="99" r="4.8" fill="#1e293b"/>
      <path d="M92 128 Q110 142 128 128 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M61 66 C64 28, 156 28, 159 66 Z" fill="#facc15" stroke="#1e293b" stroke-width="4"/>
      <path d="M52 67 Q110 56 168 67 Q172 74 162 76 Q110 66 58 76 Q48 74 52 67 Z" fill="#eab308" stroke="#1e293b" stroke-width="3.5"/>
    </svg>
  `);

  function setupFallback(imgEl, fallbackUri) {
    function showFallback() {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = '1';
      if (imgEl.classList.contains('driver-grip')) {
        imgEl.closest('.car-rig').classList.remove('hands-on-wheel');
      }
      imgEl.removeAttribute('srcset');
      imgEl.src = fallbackUri;
    }

    imgEl.addEventListener('error', showFallback);
    if (imgEl.hasAttribute('src') && imgEl.complete && !imgEl.naturalWidth) showFallback();
  }

  document.querySelectorAll('.driver-grip').forEach(img => setupFallback(img, FALLBACK_DRIVER_HAPPY));
  document.querySelectorAll('.chassis, .chassis-front, .engine-panel').forEach(img => setupFallback(img, FALLBACK_CHASSIS));
  setupFallback(document.getElementById('driver-surprise'), FALLBACK_DRIVER_SURPRISE);
  const engineerPhotoEl = document.getElementById('engineer-photo');
  setupFallback(engineerPhotoEl, FALLBACK_ENGINEER);

  function createCrutchSVG(variant) {
    if (variant === 0) {
      return `
        <svg viewBox="0 0 80 120" width="100%" height="100%">
          <ellipse cx="40" cy="113" rx="12" ry="5" fill="#1e293b"/>
          <path d="M20 18 L36 86 L40 112 L44 86 L60 18" fill="none" stroke="#92400e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M20 18 L36 86 L40 112 L44 86 L60 18" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="11" y="6" width="58" height="16" rx="8" fill="#78350f" stroke="#1e293b" stroke-width="4"/>
          <rect x="24" y="48" width="32" height="11" rx="5" fill="#78350f" stroke="#1e293b" stroke-width="3.5"/>
          <rect x="30" y="72" width="20" height="14" rx="2" transform="rotate(-8 40 79)" fill="#2563eb" stroke="#1e293b" stroke-width="2.5"/>
        </svg>`;
    } else if (variant === 1) {
      return `
        <svg viewBox="0 0 84 140" width="100%" height="100%">
          <path d="M36 133 L48 133 L46 122 L38 122 Z" fill="#1e293b"/>
          <path d="M22 20 L38 96 L42 128 L46 96 L62 20" fill="none" stroke="#64748b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M22 20 L38 96 L42 128 L46 96 L62 20" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="12" y="6" width="60" height="17" rx="8" fill="#475569" stroke="#1e293b" stroke-width="4"/>
          <rect x="26" y="56" width="32" height="11" rx="5" fill="#334155" stroke="#1e293b" stroke-width="3.5"/>
          <rect x="35" y="88" width="14" height="12" rx="2" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
        </svg>`;
    } else {
      return `
        <svg viewBox="0 0 110 120" width="100%" height="100%">
          <g transform="translate(-8, 4) rotate(-11 45 60)">
            <path d="M22 18 L36 86 L40 112 L44 86 L58 18" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
            <path d="M22 18 L36 86 L40 112 L44 86 L58 18" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="13" y="6" width="54" height="15" rx="7" fill="#78350f" stroke="#1e293b" stroke-width="3.5"/>
            <rect x="25" y="48" width="30" height="10" rx="5" fill="#78350f" stroke="#1e293b" stroke-width="3"/>
          </g>
          <g transform="translate(32, 0) rotate(10 45 60)">
            <path d="M22 18 L36 86 L40 112 L44 86 L58 18" fill="none" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
            <path d="M22 18 L36 86 L40 112 L44 86 L58 18" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round"/>
            <rect x="13" y="6" width="54" height="15" rx="7" fill="#334155" stroke="#1e293b" stroke-width="3.5"/>
            <rect x="25" y="48" width="30" height="10" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
            <rect x="31" y="72" width="18" height="12" rx="2" fill="#2563eb" stroke="#1e293b" stroke-width="2"/>
          </g>
        </svg>`;
    }
  }

  function createBoosterSVG() {
    return `
      <svg viewBox="0 0 64 64" width="52" height="52">
        <path d="M32 3 L35 12 M12 12 L19 19 M52 12 L45 19" stroke="#fffbeb" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M16 42 C12 36, 12 27, 17 24 C20 22, 23 25, 23 29 L23 19 C23 16, 28 16, 28 19 L28 28 L29 17 C29 14, 34 14, 34 17 L34 28 L36 19 C36 16, 41 16, 41 19 L41 30 L43 24 C44 21, 49 23, 48 27 L44 43 C42 49, 36 53, 29 53 C22 53, 18 48, 16 42 Z"
          fill="#fef08a" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="44" cy="44" r="10" fill="#22d3ee" stroke="#0c4a6e" stroke-width="2.5"/>
        <path d="M40 44 L43 47 L49 41" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }

  const speedLinesEl = document.getElementById('speed-lines');
  const speedLines = [];
  for (let i = 0; i < 14; i++) {
    const line = document.createElement('i');
    const w = 90 + (i % 4) * 55;
    line.style.width = w + 'px';
    speedLinesEl.appendChild(line);
    speedLines.push({
      el: line,
      x: Math.random() * 1400,
      previousX: 0,
      yRatio: 0.25 + (i / 14) * 0.55,
      speedMult: 1.15 + (i % 3) * 0.25,
      w
    });
  }

  const boomSparksEl = document.getElementById('boom-sparks');
  const sparkColors = ['#ffd362', '#ff814b', '#f6f7a3'];
  for (let i = 0; i < 20; i++) {
    const s = document.createElement('i');
    const size = 8 + (i % 4) * 4;
    s.className = 'spark';
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.color = sparkColors[i % 3];
    s.style.clipPath = 'polygon(47% 0,58% 40%,100% 48%,59% 59%,49% 100%,39% 61%,0 50%,39% 39%)';
    boomSparksEl.appendChild(s);
  }

  const boomSmokeEl = document.getElementById('boom-smoke');
  for (let i = 0; i < 19; i++) {
    const sm = document.createElement('i');
    sm.className = 'smoke';
    boomSmokeEl.appendChild(sm);
  }

  const sfx = {
    enabled: !report?.soundOff,
    sounds: {
      jump: new Audio('assets/sounds/jump.wav'),
      clunk: new Audio('assets/sounds/clunk.wav'),
      booster: new Audio('assets/sounds/booster.wav'),
      boom: new Audio('assets/sounds/boom.wav')
    },
    play(name) {
      if (!this.enabled) return;
      const sound = this.sounds[name];
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
  };

  const defaultThreshold = 0.08;
  const minThreshold = 0.01;
  const maxThreshold = 0.35;
  const thresholdRange = maxThreshold - minThreshold;

  function readNumber(key, fallback) {
    try {
      const value = Number.parseFloat(localStorage.getItem(key));
      return Number.isFinite(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function saveNumber(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {}
  }

  const micErrors = {
    NotAllowedError: 'Доступ запрещён. Проверь разрешения браузера и системы.',
    NotFoundError: 'Микрофон не найден.',
    NotReadableError: 'Микрофон недоступен. Проверь подключение.',
    NotSupportedError: 'Браузер не смог открыть аудиовход.'
  };

  const mic = {
    active: false,
    pending: false,
    ctx: null,
    analyser: null,
    stream: null,
    dataArray: null,
    volume: 0,
    threshold: Math.min(maxThreshold, Math.max(minThreshold, readNumber('sqw_mic_threshold', defaultThreshold))),
    async toggle() {
      if (this.pending) return;
      if (this.active) {
        this.stop();
        return;
      }
      if (!window.isSecureContext) {
        updateVoiceUI('Для микрофона открой игру через HTTPS или localhost.');
        return;
      }
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      if (!AudioEngine || !navigator.mediaDevices?.getUserMedia) {
        updateVoiceUI('Этот браузер не поддерживает микрофон.');
        return;
      }

      let context;
      try {
        context = new AudioEngine();
        this.ctx = context;
        this.pending = true;
        updateVoiceUI('Разреши доступ к микрофону.');
        const resume = context.resume().catch(() => {});
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false }
        });
        if (this.ctx !== context) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        this.stream = stream;
        await resume;
        if (this.ctx !== context) return;
        if (context.state !== 'running') throw new Error('Audio context did not start');

        const source = context.createMediaStreamSource(stream);
        this.analyser = context.createAnalyser();
        this.analyser.fftSize = 512;
        this.dataArray = new Float32Array(this.analyser.fftSize);
        source.connect(this.analyser);

        for (const track of stream.getAudioTracks()) {
          track.addEventListener('ended', () => this.stop('Микрофон отключён.'), { once: true });
        }
        this.pending = false;
        this.active = true;
        updateVoiceUI('Слушаю. Подай голос для прыжка.');
      } catch (error) {
        if (context && this.ctx !== context) return;
        this.stop(micErrors[error.name] ?? 'Не удалось включить микрофон.');
      }
    },
    stop(status = 'Микрофон выключен.') {
      this.active = false;
      this.pending = false;
      this.volume = 0;
      this.stream?.getTracks().forEach(track => track.stop());
      this.ctx?.close().catch(() => {});
      this.stream = null;
      this.ctx = null;
      this.analyser = null;
      this.dataArray = null;
      updateVoiceUI(status);
    },
    sample() {
      if (!this.active) return 0;
      this.analyser.getFloatTimeDomainData(this.dataArray);
      let sumSq = 0;
      for (const sample of this.dataArray) {
        sumSq += sample * sample;
      }
      const rms = Math.sqrt(sumSq / this.dataArray.length);
      if (rms > this.volume) {
        this.volume = rms;
      } else {
        this.volume = this.volume * 0.78 + rms * 0.22;
      }
      return this.volume;
    }
  };

  const gameViewport = document.getElementById('game-viewport');
  const stageLayer = document.getElementById('stage-layer');
  const roadWorldEl = document.getElementById('road-world');
  const horizonEl = document.getElementById('horizon');
  const horizonStripEl = document.getElementById('horizon-strip');
  const roadEl = document.getElementById('road');
  const roadLineEl = document.getElementById('road-line');
  const roadLineStripEl = document.getElementById('road-line-strip');
  const horizonPeriod = parseFloat(getComputedStyle(horizonEl).getPropertyValue('--repeat-width'));
  const roadLinePeriod = parseFloat(getComputedStyle(roadLineEl).getPropertyValue('--repeat-width'));
  const roadShadowEl = document.getElementById('road-shadow');
  const hoverGlowEl = document.getElementById('hover-glow');
  const obstaclesLayer = document.getElementById('obstacles-layer');
  const boosterLayer = document.getElementById('booster-layer');

  const carAnchorEl = document.getElementById('car-anchor');
  const carRigEl = document.getElementById('car-rig');
  const carBodyEl = document.getElementById('car-body');
  const driverEl = document.getElementById('driver');
  const driverNormalEl = document.getElementById('driver-normal');
  const driverSurpriseEl = document.getElementById('driver-surprise');
  const chassisEl = document.getElementById('chassis');
  const chassisFrontEl = document.getElementById('chassis-front');
  const enginePanelEl = document.getElementById('engine-panel');
  const wheelRearEl = document.getElementById('wheel-rear');
  const wheelFrontEl = document.getElementById('wheel-front');
  const wreckFlamesEl = document.getElementById('wreck-flames');
  const boomLayerEl = document.getElementById('boom-layer');
  const blastFlashEl = document.getElementById('blast-flash');

  function prepareBodySprite() {
    carBodyEl.decode()
      .then(() => carRigEl.classList.add('body-sprite-ready'))
      .catch(() => carRigEl.classList.remove('body-sprite-ready'));
  }
  carBodyEl.addEventListener('load', prepareBodySprite);
  carBodyEl.addEventListener('error', () => carRigEl.classList.remove('body-sprite-ready'));
  if (carBodyEl.complete && carBodyEl.naturalWidth) prepareBodySprite();

  const scoreValEl = document.getElementById('score-val');
  const bestValEl = document.getElementById('best-val');
  const goldenHudEl = document.getElementById('golden-hud');
  const goldenSecEl = document.getElementById('golden-sec');
  const goldenBarEl = document.getElementById('golden-bar');

  const micToggleBtn = document.getElementById('mic-toggle');
  const tutMicBtn = document.getElementById('tut-mic-btn');
  const voiceStatusEl = document.getElementById('voice-status');
  const tutorialVoiceStatus = document.getElementById('tutorial-voice-status');
  const meterFillEl = document.getElementById('meter-fill');
  const meterThresholdEl = document.getElementById('meter-threshold');
  const sensitivitySlider = document.getElementById('sensitivity-slider');
  const sensitivityValue = document.getElementById('sensitivity-value');
  const sfxToggleBtn = document.getElementById('sfx-toggle');

  const tutorialOverlay = document.getElementById('tutorial-overlay');
  const gameoverOverlay = document.getElementById('gameover-overlay');
  const startBtn = document.getElementById('start-btn');
  const bonusReplayBtn = document.getElementById('bonus-replay-btn');
  const endScoreEl = document.getElementById('end-score');
  const endBestEl = document.getElementById('end-best');

  sensitivitySlider.value = Math.round(((maxThreshold - mic.threshold) / thresholdRange) * 100);

  function updateSensitivityUI() {
    const percentage = sensitivitySlider.value + '%';
    sensitivityValue.textContent = percentage;
    sensitivitySlider.setAttribute('aria-valuetext', percentage);
    const pct = (mic.threshold / maxThreshold) * 100;
    meterThresholdEl.style.left = Math.min(98, Math.max(2, pct)) + '%';
  }
  updateSensitivityUI();

  function updateVoiceUI(statusText) {
    for (const button of [micToggleBtn, tutMicBtn]) {
      button.disabled = mic.pending;
      button.setAttribute('aria-pressed', String(mic.active));
    }
    micToggleBtn.classList.toggle('mic-on', mic.active);
    micToggleBtn.textContent = mic.active ? 'Голос включён' : 'Микрофон';
    tutMicBtn.textContent = mic.active ? 'Выключить микрофон' : 'Включить микрофон';
    voiceStatusEl.textContent = statusText;
    tutorialVoiceStatus.textContent = statusText;
  }

  micToggleBtn.addEventListener('click', () => mic.toggle());
  tutMicBtn.addEventListener('click', () => mic.toggle());

  sensitivitySlider.addEventListener('input', () => {
    const sensitivity = Number(sensitivitySlider.value) / 100;
    mic.threshold = maxThreshold - sensitivity * thresholdRange;
    saveNumber('sqw_mic_threshold', mic.threshold);
    updateSensitivityUI();
  });

  window.addEventListener('pagehide', () => {
    if (mic.active || mic.pending) mic.stop();
  });

  function updateSoundButton() {
    sfxToggleBtn.setAttribute('aria-pressed', String(sfx.enabled));
    sfxToggleBtn.textContent = sfx.enabled ? 'Звук' : 'Без звука';
  }
  if (!sfx.enabled) updateSoundButton();

  sfxToggleBtn.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    updateSoundButton();
    if (!sfx.enabled) Object.values(sfx.sounds).forEach(sound => sound.pause());
  });

  const CAR_SCALE = 0.35;
  const CAR_W = 660 * CAR_SCALE;
  const CAR_H = 600 * CAR_SCALE;

  let worldScale = 1;
  let logicalW = 1200;
  let logicalH = 720;
  let groundY = 500;
  let carX = 120;

  function resizeStage() {
    const vw = gameViewport.clientWidth;
    const vh = gameViewport.clientHeight;
    if (!vw || !vh) return;
    const isPortrait = vw < vh;

    if (isPortrait) {
      worldScale = vw / 760;
    } else {
      worldScale = Math.min(vw / 1140, vh / 680);
    }

    logicalW = vw / worldScale;
    logicalH = vh / worldScale;

    groundY = isPortrait
      ? Math.min(logicalH - 250, Math.max(440, logicalH * 0.62))
      : Math.min(logicalH - 155, Math.max(430, logicalH * 0.72));

    carX = isPortrait ? 52 : Math.min(180, logicalW * 0.14);

    stageLayer.style.width = logicalW + 'px';
    stageLayer.style.height = logicalH + 'px';
    stageLayer.style.transform = `scale(${worldScale})`;

    roadEl.style.top = (groundY - 12) + 'px';
    roadEl.style.height = (logicalH - groundY + 20) + 'px';
    roadLineEl.style.top = (groundY + 42) + 'px';
    horizonEl.style.top = (groundY - 196) + 'px';
    hoverGlowEl.style.transform = `translate3d(${carX - 8}px, ${groundY - 18}px, 0)`;

    speedLines.forEach(sl => {
      sl.el.style.top = (groundY - 290 + sl.yRatio * 340) + 'px';
    });
    prepareCrutches();
  }

  const STATE = {
    TUTORIAL: 'tutorial',
    PLAYING: 'playing',
    CRASHING: 'crashing',
    GAMEOVER: 'gameover'
  };

  let gameState = STATE.TUTORIAL;
  let score = 0;
  let shownScore = 0;
  let shownGoldenTenths = null;
  let bestScore = Math.max(0, Math.trunc(readNumber('sqw_best_score', 0)));
  bestValEl.textContent = bestScore;

  const player = {
    yOffset: 0,
    vy: 0,
    isGrounded: true,
    jumpCooldown: 0,
    wheelAngle: 0,
    bump: 0,
    pitch: 0,
    poseStartBump: 0,
    poseStartPitch: 0,
    poseBlend: 1,
    lastClunkQuad: 0,
    goldenMode: false,
    goldenTicks: 0,
    postFlightGrace: 0
  };

  const previousPose = { yOffset: 0, bump: 0, pitch: 0, wheelAngle: 0 };
  const BASE_SPEED = 490;
  const MIN_SPAWN_TIME = 0.82;
  const STEP = 1 / 60;
  const MAX_STEPS = 3;
  const GOLDEN_TICKS = 5 / STEP;
  let currentSpeed = BASE_SPEED;
  let distance = 0;
  let previousDistance = 0;
  let spawnTimer = 1.15;
  let boosterCheckTimer = 0;
  let runTime = 0;
  let accumulator = 0;
  let lastTime = null;
  const obstacles = [];
  let boosterItem = null;
  let crashTimeline = null;

  const GRAVITY = 2850;
  const JUMP_VELOCITY = -1040;
  const HOVER_HEIGHT = -165;
  const POSE_BLEND_TIME = 0.075;

  function resetKartVisuals() {
    if (crashTimeline) {
      crashTimeline.kill();
      crashTimeline = null;
    }

    if (window.gsap && gameState === STATE.GAMEOVER) {
      gsap.set([
        carRigEl, driverEl, driverNormalEl, driverSurpriseEl,
        chassisEl, chassisFrontEl, enginePanelEl, wheelRearEl, wheelFrontEl,
        wreckFlamesEl, boomLayerEl, blastFlashEl, roadShadowEl
      ], { clearProps: 'all' });
      gsap.set('#boom-layer .fire-core, #boom-layer .fire-ring, #boom-layer .spark, #boom-layer .smoke', { clearProps: 'all' });
    }

    carRigEl.classList.remove('is-crashing');
    driverNormalEl.style.opacity = '1';
    driverSurpriseEl.style.opacity = '0';
    chassisFrontEl.style.opacity = '1';
    enginePanelEl.style.opacity = '0';
    chassisEl.style.clipPath = '';
    chassisEl.style.filter = '';
    wreckFlamesEl.style.opacity = '0';
    boomLayerEl.classList.remove('active');
    boomLayerEl.style.opacity = '0';
    blastFlashEl.style.opacity = '0';
  }

  function clearEntities() {
    for (const obstacle of obstacles) parkCrutch(obstacle);
    obstacles.length = 0;
    if (boosterItem) {
      boosterEl.hidden = true;
      boosterItem = null;
    }
  }

  function snapshotPose() {
    previousPose.yOffset = player.yOffset;
    previousPose.bump = player.bump;
    previousPose.pitch = player.pitch;
    previousPose.wheelAngle = player.wheelAngle;
  }

  function startRun({ withBonus = false } = {}) {
    resetKartVisuals();
    clearEntities();

    tutorialOverlay.close();
    gameoverOverlay.close();

    score = 0;
    updateScore();
    currentSpeed = BASE_SPEED;
    spawnTimer = 1.15;
    boosterCheckTimer = 0;
    previousDistance = distance;
    for (const line of speedLines) line.previousX = line.x;
    runTime = 0;
    accumulator = 0;
    lastTime = performance.now();

    player.yOffset = withBonus ? HOVER_HEIGHT : 0;
    player.vy = 0;
    player.isGrounded = !withBonus;
    player.jumpCooldown = 0;
    player.wheelAngle = 0;
    player.bump = 0;
    player.pitch = 0;
    player.lastClunkQuad = 0;
    player.postFlightGrace = 0;

    if (withBonus) {
      activateGoldenMode();
    } else {
      deactivateGoldenMode();
    }

    gameState = STATE.PLAYING;
    snapshotPose();
    renderRun(0);
    report?.start();
  }

  function blendKartPose() {
    player.poseStartPitch = player.pitch;
    player.poseStartBump = player.bump;
    player.poseBlend = 0;
  }

  function activateGoldenMode() {
    player.goldenMode = true;
    player.goldenTicks = GOLDEN_TICKS;
    player.isGrounded = false;
    player.vy = 0;
    blendKartPose();
    carRigEl.classList.add('is-golden');
    roadWorldEl.classList.add('golden-sky');
    goldenHudEl.classList.add('active');
    hoverGlowEl.classList.add('active');
    sfx.play('booster');
  }

  function deactivateGoldenMode() {
    player.goldenMode = false;
    player.goldenTicks = 0;
    player.postFlightGrace = 0.75;
    blendKartPose();
    carRigEl.classList.remove('is-golden');
    roadWorldEl.classList.remove('golden-sky');
    goldenHudEl.classList.remove('active');
    hoverGlowEl.classList.remove('active');
  }

  function jump(input) {
    if (gameState !== STATE.PLAYING) return;
    if (player.goldenMode) return;
    if (player.isGrounded && player.jumpCooldown <= 0) {
      player.vy = JUMP_VELOCITY;
      player.isGrounded = false;
      player.jumpCooldown = 0.24;
      blendKartPose();
      report?.accept(input);
      sfx.play('jump');
    }
  }

  const crutchVariants = [
    { below: 0.42, w: 66, h: 102 },
    { below: 0.78, w: 72, h: 118 },
    { below: 1, w: 96, h: 108 }
  ].map((variant, index) => {
    const template = document.createElement('div');
    template.className = 'crutch-entity';
    template.hidden = true;
    template.style.width = variant.w + 'px';
    template.style.height = variant.h + 'px';
    template.innerHTML = createCrutchSVG(index);
    return { ...variant, template, pool: [] };
  });

  function addCrutchToPool(variant) {
    const el = variant.template.cloneNode(true);
    obstaclesLayer.append(el);
    const obstacle = { el, w: variant.w, h: variant.h, x: 0, previousX: 0, tilt: 0 };
    variant.pool.push(obstacle);
    return obstacle;
  }

  function prepareCrutches() {
    // At maximum density, consecutive crutches are at least this far apart.
    const spacing = BASE_SPEED * MIN_SPAWN_TIME;
    const count = Math.ceil((logicalW + 80 + 160) / spacing) + 1;
    for (const variant of crutchVariants) {
      while (variant.pool.length < count) addCrutchToPool(variant);
    }
  }

  function spawnCrutch() {
    const roll = Math.random();
    const variant = crutchVariants.find(({ below }) => roll < below);
    const obstacle = variant.pool.find(({ el }) => el.hidden) ?? addCrutchToPool(variant);
    obstacle.x = obstacle.previousX = logicalW + 80;
    obstacle.tilt = (Math.random() - 0.5) * 8;
    obstacle.el.hidden = false;
    obstacles.push(obstacle);
    report?.crutch();
  }

  function parkCrutch(obstacle) {
    // Keep the prepared layer offscreen until the next spawn.
    obstacle.el.hidden = true;
    obstacle.el.style.removeProperty('transform');
  }

  const boosterEl = document.createElement('div');
  boosterEl.hidden = true;
  boosterEl.className = 'booster-entity';
  boosterEl.innerHTML = `
    <div class="booster-orb">${createBoosterSVG()}</div>
    <div class="booster-tag">ЗОЛОТЫЕ РУКИ</div>
  `;
  boosterLayer.append(boosterEl);

  function spawnGoldenBooster() {
    if (boosterItem) return;
    const x = logicalW + 90;
    boosterItem = { x, previousX: x, size: 112 };
    boosterEl.hidden = false;
  }

  function showGameover() {
    gameState = STATE.GAMEOVER;
    if (!engineerPhotoEl.hasAttribute('src')) {
      engineerPhotoEl.srcset = engineerPhotoEl.dataset.srcset;
      engineerPhotoEl.src = engineerPhotoEl.dataset.src;
    }
    report?.finish(gameoverOverlay);
    gameoverOverlay.showModal();
    if (report) gameoverOverlay.scrollTop = 0;
  }

  function triggerCrash() {
    gameState = STATE.CRASHING;
    deactivateGoldenMode();
    carRigEl.classList.add('is-crashing');
    sfx.play('boom');
    chassisEl.style.clipPath = 'none';

    const finalScore = Math.floor(score);
    if (finalScore > bestScore) {
      bestScore = finalScore;
      saveNumber('sqw_best_score', bestScore);
      bestValEl.textContent = bestScore;
    }
    endScoreEl.textContent = finalScore;
    endBestEl.textContent = bestScore;

    const hoodCenterX = carX + CAR_W * 0.72;
    const hoodCenterY = groundY + player.yOffset - CAR_H * 0.34;
    boomLayerEl.style.left = (hoodCenterX - 744) + 'px';
    boomLayerEl.style.top = (hoodCenterY - 895) + 'px';
    boomLayerEl.style.transform = 'scale(0.65)';
    boomLayerEl.classList.add('active');

    if (window.gsap) {
      const tl = gsap.timeline({ onComplete: showGameover });
      crashTimeline = tl;

      tl.set(driverNormalEl, { opacity: 0 }, 0);
      tl.set(driverSurpriseEl, { opacity: 1 }, 0);
      tl.to(driverEl, { y: -24, rotation: -6, duration: 0.14, ease: 'power2.out' }, 0);

      tl.set(chassisFrontEl, { opacity: 0 }, 0.08);
      tl.set(chassisEl, {
        clipPath: 'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,55% 41%,55% 65%,88% 65%,96% 55%,90% 48%,75% 39%,65% 38%,55% 41%,0 0)'
      }, 0.08);
      tl.set(enginePanelEl, { opacity: 1 }, 0.08);
      tl.to(enginePanelEl, { x: 70, y: -344, rotation: 63, duration: 0.36, ease: 'power2.out' }, 0.08);
      tl.to(enginePanelEl, { x: 113, y: 163, rotation: 211, duration: 0.44, ease: 'power2.in' }, 0.44);

      tl.to(chassisEl, { y: -117, x: -38, rotation: -17, duration: 0.3, ease: 'power2.out' }, 0.08);
      tl.to(chassisEl, { y: 103, x: -27, rotation: 7, duration: 0.42, ease: 'power2.in' }, 0.38);
      tl.to(chassisEl, { filter: 'saturate(0.45) brightness(0.72)', duration: 0.35 }, 0.28);

      tl.to(wheelRearEl, { x: -164, y: -169, rotation: 505, duration: 0.3, ease: 'power2.out' }, 0.1);
      tl.to(wheelRearEl, { x: -199, y: 32, rotation: 380, duration: 0.4, ease: 'bounce.out' }, 0.4);
      tl.to(wheelFrontEl, { x: 119, y: -178, rotation: 945, duration: 0.32, ease: 'power2.out' }, 0.1);
      tl.to(wheelFrontEl, { x: 205, y: 14, rotation: 1140, duration: 0.4, ease: 'bounce.out' }, 0.42);

      tl.to(driverEl, { x: -177, y: -209, rotation: -22, duration: 0.38, ease: 'power2.out' }, 0.08);
      tl.to(driverEl, { x: -232, y: 420, rotation: -28, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0.46);

      tl.fromTo(wreckFlamesEl, { opacity: 0, scaleX: 0.9, scaleY: 0.25 },
        { opacity: 0.98, scaleX: 1.08, scaleY: 1.05, duration: 0.25, ease: 'power2.out' }, 0.25);

      tl.fromTo('#boom-layer .fire-core',
        { scale: 0.14, opacity: 1, rotation: -13, y: 18 },
        { scale: 1.45, opacity: 1, rotation: 7, y: -78, duration: 0.24, ease: 'power3.out' }, 0.05);
      tl.to('#boom-layer .fire-core',
        { scale: 1.65, y: -178, rotation: 15, opacity: 0.78, duration: 0.24, ease: 'power1.inOut' }, 0.29);
      tl.to('#boom-layer .fire-core',
        { scale: 1.4, y: -250, opacity: 0, duration: 0.32, ease: 'power2.out' }, 0.53);

      tl.fromTo('#boom-layer .fire-ring',
        { scale: 0.45, opacity: 0.95 },
        { scale: 4.5, opacity: 0, duration: 0.54, ease: 'power3.out' }, 0.08);

      const sparks = Array.from(document.querySelectorAll('#boom-layer .spark'));
      sparks.forEach((sp, i) => {
        const heading = Math.PI + (i / 19) * Math.PI * 1.44;
        const dx = Math.cos(heading) * (240 + (i % 6) * 55);
        const dy = Math.sin(heading) * (270 + (i % 7) * 37);
        const st = 0.05 + (i % 5) * 0.012;
        tl.fromTo(sp, { opacity: 0, x: 0, y: 0, scale: 0.4 },
          { opacity: 1, x: dx * 0.2, y: dy * 0.22, scale: 1.9, duration: 0.08, ease: 'power2.out' }, st);
        tl.to(sp, { x: dx, y: dy, rotation: 110 + i * 17, scale: 0.75, opacity: 0.9, duration: 0.38, ease: 'power2.out' }, st + 0.08);
        tl.to(sp, { x: dx * 1.24, y: dy + 177, scale: 0.35, opacity: 0, duration: 0.42, ease: 'power1.in' }, st + 0.46);
      });

      const smokes = Array.from(document.querySelectorAll('#boom-layer .smoke'));
      smokes.forEach((puff, i) => {
        const late = i >= 10;
        const travelX = (i % 2 ? -1 : 1) * (55 + i * 26);
        const travelY = late ? 60 + (i % 6) * 34 : -40 - i * 28;
        const st = late ? 0.68 + (i - 10) * 0.018 : 0.16 + i * 0.03;
        tl.fromTo(puff, { opacity: 0, x: 0, y: 12, scale: 0.1, rotation: i * 13 },
          { opacity: late ? 0.92 : 0.85, x: travelX * 0.5, y: travelY * 0.55, scale: late ? 1.5 : 0.95 + (i % 4) * 0.16, duration: 0.35, ease: 'power2.out' }, st);
        tl.to(puff, { x: travelX, y: travelY - 100, scale: late ? 2.8 : 1.7, opacity: late ? 0.85 : 0.45, duration: 0.44, ease: 'power1.inOut' }, st + 0.35);
        tl.to(puff, { opacity: 0, duration: 0.22, overwrite: 'auto' }, 1.25);
      });

      tl.to(blastFlashEl, { opacity: 0.85, duration: 0.24, ease: 'sine.inOut' }, 1.0);
      tl.to(blastFlashEl, { opacity: 0, duration: 0.26, ease: 'power1.inOut' }, 1.24);
    } else {
      driverNormalEl.style.opacity = '0';
      driverSurpriseEl.style.opacity = '1';
      setTimeout(showGameover, 900);
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.target instanceof Element && e.target.closest('button, input, a')) return;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      if (e.repeat) return;
      if (gameState === STATE.TUTORIAL) {
        startRun();
      } else if (gameState === STATE.PLAYING) {
        jump('keyboard');
      }
    }
  });

  gameViewport.addEventListener('pointerdown', (e) => {
    if (e.isPrimary && e.button === 0) jump(e.pointerType === 'touch' ? 'tap' : 'click');
  });

  startBtn.addEventListener('click', () => startRun());
  bonusReplayBtn.addEventListener('click', () => startRun({ withBonus: true }));

  for (const dialog of [tutorialOverlay, gameoverOverlay]) {
    dialog.addEventListener('cancel', (event) => event.preventDefault());
  }
  document.getElementById('preview-obstacle').append(crutchVariants[1].template.firstElementChild.cloneNode(true));

  const lerp = (from, to, alpha) => from + (to - from) * alpha;

  function updateScore() {
    const wholeScore = Math.floor(score);
    if (wholeScore === shownScore) return;
    shownScore = wholeScore;
    scoreValEl.textContent = wholeScore;
  }

  function stepKart() {
    snapshotPose();
    let bump = 0;
    let pitch;

    if (player.goldenMode) {
      const targetY = HOVER_HEIGHT + Math.sin(runTime * 8) * 10;
      player.yOffset = lerp(player.yOffset, targetY, STEP * 8);
      pitch = Math.sin(runTime * 6) * 1.4 - 2;
    } else {
      if (!player.isGrounded) {
        player.vy += GRAVITY * STEP;
        player.yOffset += player.vy * STEP;
        if (player.yOffset >= 0) {
          player.yOffset = 0;
          player.vy = 0;
          player.isGrounded = true;
          blendKartPose();
          report?.land();
          sfx.play('clunk');
        }
      }

      const angularSpeed = (currentSpeed / 53) * (180 / Math.PI) * 0.85;
      player.wheelAngle += angularSpeed * STEP;

      if (player.isGrounded) {
        const rearRad = player.wheelAngle * Math.PI / 180;
        const frontRad = (player.wheelAngle + 22) * Math.PI / 180;
        const rearLift = Math.abs(Math.cos(rearRad)) + Math.abs(Math.sin(rearRad)) - 1;
        const frontLift = Math.abs(Math.cos(frontRad)) + Math.abs(Math.sin(frontRad)) - 1;
        bump = (rearLift + frontLift) * 15.5;
        pitch = (rearLift - frontLift) * 11 + Math.sin(rearRad * 2) * 1.8;

        const quad = Math.floor(player.wheelAngle / 90);
        if (quad !== player.lastClunkQuad) {
          player.lastClunkQuad = quad;
          if (Math.random() < 0.35) sfx.play('clunk');
        }
      } else {
        pitch = Math.max(-14, Math.min(14, player.vy * 0.012));
      }
    }

    player.poseBlend = Math.min(1, player.poseBlend + STEP / POSE_BLEND_TIME);
    const t = player.poseBlend;
    const ease = t * t * (3 - 2 * t);
    player.bump = lerp(player.poseStartBump, bump, ease);
    player.pitch = lerp(player.poseStartPitch, pitch, ease);
  }

  function stepRun() {
    runTime += STEP;
    currentSpeed = Math.min(1180, BASE_SPEED + score * 0.42);
    score += STEP * (currentSpeed / 42);
    const travel = currentSpeed * STEP;
    previousDistance = distance;
    distance += travel;

    if (player.jumpCooldown > 0) player.jumpCooldown -= STEP;
    if (player.postFlightGrace > 0) player.postFlightGrace -= STEP;

    for (const line of speedLines) {
      line.previousX = line.x;
      line.x -= travel * line.speedMult;
      if (line.x < -line.w - 60) {
        line.x = line.previousX = logicalW + Math.random() * 240;
      }
    }

    if (player.goldenMode) {
      player.goldenTicks--;
      if (player.goldenTicks === 0) deactivateGoldenMode();
    } else {
      boosterCheckTimer += STEP;
      if (boosterCheckTimer >= 10) {
        boosterCheckTimer = 0;
        if (Math.random() < 0.33) spawnGoldenBooster();
      }
    }

    stepKart();
    spawnTimer -= STEP;
    if (spawnTimer <= 0) {
      spawnCrutch();
      spawnTimer = (MIN_SPAWN_TIME + Math.random() * 1.15) * Math.max(0.54, BASE_SPEED / currentSpeed);
    }

    const carLeft = carX + CAR_W * 0.14;
    const carRight = carX + CAR_W * 0.84;
    const carTop = groundY - CAR_H * 0.62 + player.yOffset;
    const carBottom = groundY - 8 + player.yOffset;

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obstacle = obstacles[i];
      obstacle.previousX = obstacle.x;
      obstacle.x -= travel;

      if (obstacle.x < -160) {
        parkCrutch(obstacle);
        obstacles.splice(i, 1);
        continue;
      }

      if (!player.goldenMode && player.postFlightGrace <= 0) {
        const obsY = groundY - obstacle.h + 6;
        const obsLeft = obstacle.x + obstacle.w * 0.22;
        const obsRight = obstacle.x + obstacle.w * 0.78;
        const obsTop = obsY + obstacle.h * 0.16;
        const obsBottom = obsY + obstacle.h * 0.94;

        if (carRight > obsLeft && carLeft < obsRight && carBottom > obsTop && carTop < obsBottom) return true;
      }
    }

    if (boosterItem) {
      boosterItem.previousX = boosterItem.x;
      boosterItem.x -= travel;
      const bLeft = boosterItem.x + 12;
      const bRight = boosterItem.x + boosterItem.size - 12;
      const bTop = groundY - 245 + 10;
      const bBottom = groundY - 245 + boosterItem.size - 10;

      const pickedUp = carRight > bLeft && carLeft < bRight && carBottom > bTop && carTop < bBottom;
      if (pickedUp || boosterItem.x < -160) {
        boosterEl.hidden = true;
        boosterItem = null;
        if (pickedUp) activateGoldenMode();
      }
    }
    return false;
  }

  function renderKart(yOffset, bump, pitch, wheelAngle, frontWheelOffset) {
    wheelRearEl.style.transform = `rotate(${wheelAngle.toFixed(1)}deg)`;
    wheelFrontEl.style.transform = `rotate(${(wheelAngle + frontWheelOffset).toFixed(1)}deg)`;
    carRigEl.style.transform = `rotate(${report?.fixedPitch ? 3 : pitch.toFixed(2)}deg)`;
    carAnchorEl.style.transform = `translate3d(${carX}px, ${(groundY - CAR_H + yOffset - bump).toFixed(2)}px, 0) scale(${CAR_SCALE})`;

    const heightRatio = Math.max(0.35, 1 + yOffset / 340);
    roadShadowEl.style.transform = `translate3d(${carX + 6}px, ${groundY - 12}px, 0) scale(${heightRatio.toFixed(2)})`;
    roadShadowEl.style.opacity = (0.9 * heightRatio).toFixed(2);
  }

  function renderRun(alpha) {
    updateScore();
    // Interpolate the distance before wrapping it so the two ends of each pattern meet.
    const roadDistance = lerp(previousDistance, distance, alpha);
    horizonStripEl.style.transform = `translate3d(${-(roadDistance * 0.14 % horizonPeriod)}px, 0, 0)`;
    roadLineStripEl.style.transform = `translate3d(${-(roadDistance % roadLinePeriod)}px, 0, 0)`;
    for (const line of speedLines) {
      line.el.style.transform = `translate3d(${lerp(line.previousX, line.x, alpha)}px, 0, 0)`;
    }

    const takingOff = previousPose.yOffset === 0 && player.yOffset < 0 && player.vy < 0;
    // Sample part of the first step even when the frame lands on a simulation tick.
    const poseAlpha = takingOff ? lerp(0.125, 1, alpha) : alpha;
    const yOffset = lerp(previousPose.yOffset, player.yOffset, poseAlpha);
    renderKart(
      yOffset,
      lerp(previousPose.bump, player.bump, poseAlpha),
      lerp(previousPose.pitch, player.pitch, poseAlpha),
      lerp(previousPose.wheelAngle, player.wheelAngle, alpha),
      22
    );
    if (yOffset <= -0.01) report?.move();

    for (const obstacle of obstacles) {
      const x = lerp(obstacle.previousX, obstacle.x, alpha);
      const y = groundY - obstacle.h + 6;
      obstacle.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${obstacle.tilt.toFixed(1)}deg)`;
    }
    if (boosterItem) {
      const x = lerp(boosterItem.previousX, boosterItem.x, alpha);
      boosterEl.style.transform = `translate3d(${x.toFixed(1)}px, ${groundY - 245}px, 0)`;
    }
    if (player.goldenMode) {
      const tenths = Math.round(player.goldenTicks * STEP * 10);
      if (tenths !== shownGoldenTenths) {
        shownGoldenTenths = tenths;
        goldenSecEl.textContent = (tenths / 10).toFixed(1);
      }
      goldenBarEl.style.transform = `scaleX(${player.goldenTicks / GOLDEN_TICKS})`;
    }
  }

  let idleTime = 0;
  let nextMeterUpdate = 0;
  let meterLevel = 0;
  let meterTriggered = false;

  function sampleVoice(now) {
    const volume = mic.sample();
    const triggered = mic.active && volume > mic.threshold;
    if (now >= nextMeterUpdate) {
      nextMeterUpdate = now + 1000 / 30;
      const level = Math.round(Math.min(1, volume / maxThreshold) * 1000) / 1000;
      if (meterLevel !== level) {
        meterLevel = level;
        meterFillEl.style.transform = `scaleX(${level})`;
      }
      if (meterTriggered !== triggered) {
        meterTriggered = triggered;
        meterFillEl.classList.toggle('triggered', triggered);
      }
    }
    return triggered;
  }

  function update(now) {
    requestAnimationFrame(update);
    if (document.hidden) return;

    if (gameState === STATE.PLAYING) report?.frame(now, sfx.enabled);
    const dt = lastTime === null ? 0 : Math.min(MAX_STEPS * STEP, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    const voiceTriggered = sampleVoice(now);

    if (gameState === STATE.TUTORIAL) {
      idleTime += dt;
      const angle = idleTime * 190;
      const radians = angle * Math.PI / 180;
      const bump = (Math.abs(Math.cos(radians)) + Math.abs(Math.sin(radians)) - 1) * 16;
      renderKart(0, bump, Math.sin(idleTime * 16) * 2.2, angle, 18);
    }
    if (gameState !== STATE.PLAYING) return;
    if (voiceTriggered) jump('voice');

    accumulator += dt;
    let crashed = false;
    for (let step = 0; step < MAX_STEPS && accumulator + 1e-8 >= STEP; step++) {
      accumulator = Math.max(0, accumulator - STEP);
      crashed = stepRun();
      if (crashed) break;
    }
    renderRun(crashed ? 1 : accumulator / STEP);
    if (crashed) triggerCrash();
  }

  document.addEventListener('visibilitychange', () => { lastTime = null; });
  new ResizeObserver(resizeStage).observe(gameViewport);
  resizeStage();
  tutorialOverlay.showModal();
  requestAnimationFrame(update);
})();
