(() => {
  const options = new URLSearchParams(location.search);
  const mode = options.get('perf');
  if (mode !== '1' && mode !== 'fixed') return;

  const fixedPitch = mode === 'fixed';
  const withoutShadow = options.get('shadow') === 'off';
  if (withoutShadow) {
    const style = document.createElement('style');
    style.textContent = '.crutch-entity { filter: none } .crutch-entity::before { display: none }';
    document.head.append(style);
  }

  const inputs = [
    ['tap', 'тап'],
    ['voice', 'голос'],
    ['click', 'клик'],
    ['keyboard', 'клавиатура']
  ];
  const format = (number) => number.toFixed(1).replace('.', ',');
  const milliseconds = (number) => Number.isFinite(number) ? format(number) + ' мс' : '—';
  let run = null;

  document.addEventListener('visibilitychange', () => {
    if (!run) return;
    run.lastFrame = null;
    run.pendingInput = null;
    run.spawnedAfterFrame = false;
    run.slowFrame = false;
  });

  window.performanceReport = {
    fixedPitch,
    soundOff: options.get('sound') === 'off',
    soundOff: options.get('sound') === 'off',

    start() {
      run = {
        intervals: [],
        counts: Object.fromEntries(inputs.map(([input]) => [input, 0])),
        maxLatency: {},
        lastFrame: null,
        slowFrame: false,
        taggedCrutchFrame: false,
        spawnedAfterFrame: false,
        pendingInput: null,
        jumping: false,
        landings: 0,
        crutches: 0,
        slowJumps: 0,
        slowCrutches: 0,
        effects: 0
      };
    },

    frame(now, effectsOn) {
      if (!run || document.hidden) return;
      run.effects |= effectsOn ? 1 : 2;
      if (run.lastFrame !== null && now > run.lastFrame) {
        const interval = now - run.lastFrame;
        run.intervals.push(interval);
        run.slowFrame = interval >= 50;
        run.taggedCrutchFrame = run.slowFrame && run.spawnedAfterFrame;
        if (run.slowFrame && run.jumping) run.slowJumps++;
        if (run.taggedCrutchFrame) run.slowCrutches++;
      }
      run.lastFrame = now;
      run.spawnedAfterFrame = false;
    },

    accept(input) {
      if (!run || document.hidden) return;
      run.counts[input]++;
      run.pendingInput = { input, acceptedAt: performance.now() };
      performance.mark('kart:jump-' + input);
      run.jumping = true;
    },

    move() {
      if (!run?.pendingInput || document.hidden) return;
      const { input, acceptedAt } = run.pendingInput;
      const latency = performance.now() - acceptedAt;
      performance.mark('kart:jump-move');
      run.maxLatency[input] = Math.max(run.maxLatency[input] ?? 0, latency);
      run.pendingInput = null;
    },

    land() {
      if (!run?.jumping || document.hidden) return;
      performance.mark('kart:land');
      run.landings++;
      run.jumping = false;
      run.pendingInput = null;
    },

    crutch() {
      if (!run || document.hidden) return;
      performance.mark('kart:crutch');
      run.crutches++;
      // Include the interval ending at the spawn and the one that contains its rendering.
      if (run.slowFrame && !run.taggedCrutchFrame) {
        run.slowCrutches++;
        run.taggedCrutchFrame = true;
      }
      run.spawnedAfterFrame = true;
    },

    finish(dialog) {
      if (!run) return;
      const sorted = run.intervals.sort((a, b) => a - b);
      const frames = sorted.length;
      const withinBudget = sorted.filter(interval => interval <= 20).length;
      const slow = sorted.filter(interval => interval >= 50).length;
      const activeInputs = inputs.filter(([input]) => run.counts[input]);
      const methods = activeInputs.map(([input, label]) => `${label} ×${run.counts[input]}`);
      const latency = activeInputs.map(([input, label]) => `${label} ${milliseconds(run.maxLatency[input])}`);
      const settings = [
        document.documentElement.dataset.performanceBuild,
        fixedPitch ? 'корпус 3°' : 'обычный наклон',
        withoutShadow ? 'без тени костыля' : '',
        ['эффекты —', 'эффекты вкл.', 'эффекты выкл.', 'эффекты смешано'][run.effects]
      ].filter(Boolean);

      let output = dialog.querySelector('#performance-summary');
      if (!output) {
        output = document.createElement('pre');
        output.id = 'performance-summary';
        output.style.cssText = 'white-space:pre-wrap; margin:0; font:500 13px/1.45 var(--font);';
        dialog.querySelector('.results-header').after(output);
      }
      output.textContent = [
        settings.join(' · '),
        `Ввод ${methods.join(', ') || '—'} · посадок ${run.landings} · костылей ${run.crutches}`,
        `Интервалов ${frames} · p95 ${milliseconds(sorted[Math.ceil(frames * 0.95) - 1])} · макс. ${milliseconds(sorted.at(-1))}`,
        `До 20 мс ${frames ? format(withinBudget / frames * 100) + '%' : '—'} · от 50 мс ${slow}`,
        `От 50 мс при прыжке ${run.slowJumps}, при появлении костыля ${run.slowCrutches}`,
        `До первого движения, макс. ${latency.join(', ') || '—'}`
      ].join('\n');
      run = null;
    }
  };
})();
