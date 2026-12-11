(() => {
  'use strict';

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
      imgEl.src = fallbackUri;
    }

    imgEl.addEventListener('error', showFallback);
    if (imgEl.complete && !imgEl.naturalWidth) showFallback();
  }

  document.querySelectorAll('.driver-grip').forEach(img => setupFallback(img, FALLBACK_DRIVER_HAPPY));
  document.querySelectorAll('.chassis, .chassis-front, .engine-panel').forEach(img => setupFallback(img, FALLBACK_CHASSIS));
  setupFallback(document.getElementById('driver-surprise'), FALLBACK_DRIVER_SURPRISE);
  setupFallback(document.getElementById('engineer-photo'), FALLBACK_ENGINEER);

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
    enabled: true,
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
  const roadEl = document.getElementById('road');
  const roadLineEl = document.getElementById('road-line');
  const roadShadowEl = document.getElementById('road-shadow');
  const hoverGlowEl = document.getElementById('hover-glow');
  const obstaclesLayer = document.getElementById('obstacles-layer');
  const boosterLayer = document.getElementById('booster-layer');

  const carAnchorEl = document.getElementById('car-anchor');
  const carRigEl = document.getElementById('car-rig');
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

  sfxToggleBtn.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    sfxToggleBtn.setAttribute('aria-pressed', String(sfx.enabled));
    sfxToggleBtn.textContent = sfx.enabled ? 'Звук' : 'Без звука';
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

    speedLines.forEach(sl => {
      sl.el.style.top = (groundY - 290 + sl.yRatio * 340) + 'px';
    });
  }

  new ResizeObserver(resizeStage).observe(gameViewport);
  resizeStage();

  const STATE = {
    TUTORIAL: 'tutorial',
    PLAYING: 'playing',
    CRASHING: 'crashing',
    GAMEOVER: 'gameover'
  };

  let gameState = STATE.TUTORIAL;
  let score = 0;
  let bestScore = Math.max(0, Math.trunc(readNumber('sqw_best_score', 0)));
  bestValEl.textContent = bestScore;

  const player = {
    yOffset: 0,
    vy: 0,
    isGrounded: true,
    jumpCooldown: 0,
    wheelAngle: 0,
    lastClunkQuad: 0,
    goldenMode: false,
    goldenTimer: 0,
    postFlightGrace: 0
  };

  let baseSpeed = 490;
  let currentSpeed = baseSpeed;
  let horizonOffset = 0;
  let roadLineOffset = 0;
  let spawnTimer = 1.0;
  let boosterCheckTimer = 0;
  let obstacles = [];
  let boosterItem = null;
  let crashTimeline = null;

  const GRAVITY = 2850;
  const JUMP_VELOCITY = -1040;
  const HOVER_HEIGHT = -165;

  function resetKartVisuals() {
    if (crashTimeline) {
      crashTimeline.kill();
      crashTimeline = null;
    }

    if (window.gsap) {
      gsap.set([
        carRigEl, driverEl, driverNormalEl, driverSurpriseEl,
        chassisEl, chassisFrontEl, enginePanelEl, wheelRearEl, wheelFrontEl,
        wreckFlamesEl, boomLayerEl, blastFlashEl, roadShadowEl
      ], { clearProps: 'all' });
      gsap.set('#boom-layer .fire-core, #boom-layer .fire-ring, #boom-layer .spark, #boom-layer .smoke', { clearProps: 'all' });
    }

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
    obstacles.forEach(o => o.el.remove());
    obstacles = [];
    if (boosterItem) {
      boosterItem.el.remove();
      boosterItem = null;
    }
  }

  function startRun({ withBonus = false } = {}) {
    resetKartVisuals();
    clearEntities();

    tutorialOverlay.close();
    gameoverOverlay.close();

    score = 0;
    scoreValEl.textContent = '0';
    currentSpeed = baseSpeed;
    spawnTimer = 1.15;
    boosterCheckTimer = 0;

    player.yOffset = withBonus ? HOVER_HEIGHT : 0;
    player.vy = 0;
    player.isGrounded = !withBonus;
    player.jumpCooldown = 0;
    player.wheelAngle = 0;
    player.lastClunkQuad = 0;
    player.postFlightGrace = 0;

    if (withBonus) {
      activateGoldenMode();
    } else {
      deactivateGoldenMode();
    }

    gameState = STATE.PLAYING;
  }

  function activateGoldenMode() {
    player.goldenMode = true;
    player.goldenTimer = 5.0;
    player.isGrounded = false;
    player.vy = 0;
    carRigEl.classList.add('is-golden');
    roadWorldEl.classList.add('golden-sky');
    goldenHudEl.classList.add('active');
    hoverGlowEl.classList.add('active');
    sfx.play('booster');
  }

  function deactivateGoldenMode() {
    player.goldenMode = false;
    player.goldenTimer = 0;
    player.postFlightGrace = 0.75;
    carRigEl.classList.remove('is-golden');
    roadWorldEl.classList.remove('golden-sky');
    goldenHudEl.classList.remove('active');
    hoverGlowEl.classList.remove('active');
  }

  function jump() {
    if (gameState !== STATE.PLAYING) return;
    if (player.goldenMode) return;
    if (player.isGrounded && player.jumpCooldown <= 0) {
      player.vy = JUMP_VELOCITY;
      player.isGrounded = false;
      player.jumpCooldown = 0.24;
      sfx.play('jump');
    }
  }

  function spawnCrutch() {
    const roll = Math.random();
    let variant = 0;
    let w = 68;
    let h = 104;

    if (roll < 0.42) {
      variant = 0; w = 66; h = 102;
    } else if (roll < 0.78) {
      variant = 1; w = 72; h = 118;
    } else {
      variant = 2; w = 96; h = 108;
    }

    const el = document.createElement('div');
    el.className = 'crutch-entity';
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.innerHTML = createCrutchSVG(variant);
    obstaclesLayer.appendChild(el);

    obstacles.push({
      el,
      x: logicalW + 80,
      y: groundY - h + 6,
      w,
      h,
      tilt: (Math.random() - 0.5) * 8
    });
  }

  function spawnGoldenBooster() {
    if (boosterItem) return;
    const el = document.createElement('div');
    el.className = 'booster-entity';
    el.innerHTML = `
      <div class="booster-orb">${createBoosterSVG()}</div>
      <div class="booster-tag">ЗОЛОТЫЕ РУКИ</div>
    `;
    boosterLayer.appendChild(el);

    boosterItem = {
      el,
      x: logicalW + 90,
      y: groundY - 245,
      w: 112,
      h: 112
    };
  }

  function showGameover() {
    gameState = STATE.GAMEOVER;
    gameoverOverlay.showModal();
  }

  function triggerCrash() {
    gameState = STATE.CRASHING;
    deactivateGoldenMode();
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
        jump();
      }
    }
  });

  gameViewport.addEventListener('pointerdown', (e) => {
    if (e.isPrimary && e.button === 0) jump();
  });

  startBtn.addEventListener('click', () => startRun());
  bonusReplayBtn.addEventListener('click', () => startRun({ withBonus: true }));

  for (const dialog of [tutorialOverlay, gameoverOverlay]) {
    dialog.addEventListener('cancel', (event) => event.preventDefault());
  }
  document.getElementById('preview-obstacle').innerHTML = createCrutchSVG(1);
  tutorialOverlay.showModal();

  let lastTime = performance.now();
  let idleTime = 0;

  function update(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const vol = mic.sample();
    const volPct = Math.min(100, (vol / maxThreshold) * 100);
    meterFillEl.style.width = volPct.toFixed(1) + '%';
    const voiceTriggered = mic.active && vol > mic.threshold;
    meterFillEl.classList.toggle('triggered', voiceTriggered);

    if (gameState === STATE.PLAYING && voiceTriggered && player.isGrounded && player.jumpCooldown <= 0) {
      jump();
    }

    if (gameState === STATE.TUTORIAL) {
      idleTime += dt;
      const idleWheelRot = idleTime * 190;
      const rRad = (idleWheelRot * Math.PI) / 180;
      const bump = (Math.abs(Math.cos(rRad)) + Math.abs(Math.sin(rRad)) - 1) * 16;
      const pitch = Math.sin(idleTime * 16) * 2.2;

      wheelRearEl.style.transform = `rotate(${idleWheelRot}deg)`;
      wheelFrontEl.style.transform = `rotate(${idleWheelRot + 18}deg)`;
      carRigEl.style.transform = `rotate(${pitch.toFixed(2)}deg)`;
      carAnchorEl.style.transform = `translate3d(${carX}px, ${groundY - CAR_H - bump}px, 0) scale(${CAR_SCALE})`;
      roadShadowEl.style.transform = `translate3d(${carX + 6}px, ${groundY - 12}px, 0)`;
    }

    if (gameState === STATE.PLAYING) {
      currentSpeed = Math.min(1180, baseSpeed + score * 0.42);
      score += dt * (currentSpeed / 42);
      scoreValEl.textContent = Math.floor(score);

      if (player.jumpCooldown > 0) player.jumpCooldown -= dt;
      if (player.postFlightGrace > 0) player.postFlightGrace -= dt;

      horizonOffset = (horizonOffset - currentSpeed * 0.14 * dt) % 10000;
      roadLineOffset = (roadLineOffset - currentSpeed * dt) % 186;
      horizonEl.style.backgroundPosition = `${horizonOffset}px 0`;
      roadLineEl.style.backgroundPosition = `${roadLineOffset}px 0`;

      speedLines.forEach(sl => {
        sl.x -= currentSpeed * sl.speedMult * dt;
        if (sl.x < -sl.w - 60) {
          sl.x = logicalW + Math.random() * 240;
        }
        sl.el.style.transform = `translate3d(${sl.x}px, 0, 0)`;
        sl.el.style.opacity = player.goldenMode ? '0.85' : '0.55';
      });

      if (!player.goldenMode) {
        boosterCheckTimer += dt;
        if (boosterCheckTimer >= 10.0) {
          boosterCheckTimer = 0;
          if (Math.random() < 0.33) {
            spawnGoldenBooster();
          }
        }
      } else {
        player.goldenTimer -= dt;
        if (player.goldenTimer <= 0) {
          deactivateGoldenMode();
        } else {
          goldenSecEl.textContent = player.goldenTimer.toFixed(1);
          goldenBarEl.style.width = ((player.goldenTimer / 5.0) * 100).toFixed(1) + '%';
        }
      }

      if (player.goldenMode) {
        const targetY = HOVER_HEIGHT + Math.sin(now * 0.008) * 10;
        player.yOffset += (targetY - player.yOffset) * Math.min(1, dt * 8);
        player.vy = 0;
        player.isGrounded = false;
      } else {
        if (!player.isGrounded) {
          player.vy += GRAVITY * dt;
          player.yOffset += player.vy * dt;
          if (player.yOffset >= 0) {
            player.yOffset = 0;
            player.vy = 0;
            player.isGrounded = true;
            sfx.play('clunk');
          }
        }
      }

      let squareBumpY = 0;
      let chassisPitch = 0;

      if (player.goldenMode) {
        chassisPitch = Math.sin(now * 0.006) * 1.4 - 2.0;
      } else {
        const angularSpeed = (currentSpeed / 53) * (180 / Math.PI) * 0.85;
        player.wheelAngle += angularSpeed * dt;

        const rearRad = (player.wheelAngle * Math.PI) / 180;
        const frontRad = ((player.wheelAngle + 22) * Math.PI) / 180;

        const rearLift = (Math.abs(Math.cos(rearRad)) + Math.abs(Math.sin(rearRad)) - 1);
        const frontLift = (Math.abs(Math.cos(frontRad)) + Math.abs(Math.sin(frontRad)) - 1);

        if (player.isGrounded) {
          squareBumpY = (rearLift + frontLift) * 15.5;
          chassisPitch = (rearLift - frontLift) * 11 + Math.sin(rearRad * 2) * 1.8;

          const quad = Math.floor(player.wheelAngle / 90);
          if (quad !== player.lastClunkQuad) {
            player.lastClunkQuad = quad;
            if (Math.random() < 0.35) sfx.play('clunk');
          }
        } else {
          chassisPitch = Math.max(-14, Math.min(14, player.vy * 0.012));
        }

        wheelRearEl.style.transform = `rotate(${player.wheelAngle.toFixed(1)}deg)`;
        wheelFrontEl.style.transform = `rotate(${(player.wheelAngle + 22).toFixed(1)}deg)`;
      }

      carRigEl.style.transform = `rotate(${chassisPitch.toFixed(2)}deg)`;
      carAnchorEl.style.transform = `translate3d(${carX}px, ${(groundY - CAR_H + player.yOffset - squareBumpY).toFixed(1)}px, 0) scale(${CAR_SCALE})`;

      const heightRatio = Math.max(0.35, 1 + player.yOffset / 340);
      roadShadowEl.style.transform = `translate3d(${carX + 6}px, ${groundY - 12}px, 0) scale(${heightRatio.toFixed(2)})`;
      roadShadowEl.style.opacity = (0.9 * heightRatio).toFixed(2);
      hoverGlowEl.style.transform = `translate3d(${carX - 8}px, ${groundY - 18}px, 0)`;

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnCrutch();
        const speedRatio = baseSpeed / currentSpeed;
        spawnTimer = (0.82 + Math.random() * 1.15) * Math.max(0.54, speedRatio);
      }

      const carLeft = carX + CAR_W * 0.14;
      const carRight = carX + CAR_W * 0.84;
      const carTop = groundY - CAR_H * 0.62 + player.yOffset;
      const carBottom = groundY - 8 + player.yOffset;

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= currentSpeed * dt;
        o.el.style.transform = `translate3d(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px, 0) rotate(${o.tilt.toFixed(1)}deg)`;

        if (o.x < -160) {
          o.el.remove();
          obstacles.splice(i, 1);
          continue;
        }

        if (!player.goldenMode && player.postFlightGrace <= 0) {
          const obsLeft = o.x + o.w * 0.22;
          const obsRight = o.x + o.w * 0.78;
          const obsTop = o.y + o.h * 0.16;
          const obsBottom = o.y + o.h * 0.94;

          if (carRight > obsLeft && carLeft < obsRight && carBottom > obsTop && carTop < obsBottom) {
            triggerCrash();
            break;
          }
        }
      }

      if (boosterItem) {
        boosterItem.x -= currentSpeed * dt;
        boosterItem.el.style.transform = `translate3d(${boosterItem.x.toFixed(1)}px, ${boosterItem.y.toFixed(1)}px, 0)`;

        const bLeft = boosterItem.x + 12;
        const bRight = boosterItem.x + boosterItem.w - 12;
        const bTop = boosterItem.y + 10;
        const bBottom = boosterItem.y + boosterItem.h - 10;

        if (carRight > bLeft && carLeft < bRight && carBottom > bTop && carTop < bBottom) {
          boosterItem.el.remove();
          boosterItem = null;
          activateGoldenMode();
        } else if (boosterItem.x < -160) {
          boosterItem.el.remove();
          boosterItem = null;
        }
      }
    }

    requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
})();
