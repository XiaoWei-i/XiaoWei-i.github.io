const sageLoop = document.querySelector('[data-sage-loop]');

if (sageLoop) {
  const steps = [...sageLoop.querySelectorAll('[data-sage-step]')];
  const highlights = [...sageLoop.querySelectorAll('[data-active-steps]')].map(element => ({
    element,
    activeSteps: element.dataset.activeSteps.split(' ').map(Number),
  }));
  const play = sageLoop.querySelector('[data-sage-play]');
  const previous = sageLoop.querySelector('[data-sage-prev]');
  const next = sageLoop.querySelector('[data-sage-next]');
  const status = sageLoop.querySelector('[data-sage-status]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let step = 0;
  let timer;
  let autoplay = !reducedMotion.matches;

  function render() {
    steps.forEach((item, index) => { item.hidden = index !== step; });
    highlights.forEach(({ element, activeSteps }) => {
      element.classList.toggle('is-active', activeSteps.includes(step));
    });
    sageLoop.classList.toggle('is-playing', timer !== undefined);
    play.textContent = timer !== undefined ? 'Pause animation' : 'Play animation';
    previous.disabled = step === 0;
    next.disabled = step === steps.length - 1;
    status.textContent = `${step + 1} / ${steps.length}`;
  }

  function pause() {
    window.clearInterval(timer);
    timer = undefined;
    render();
  }

  function start() {
    if (timer !== undefined) return;
    if (step === steps.length - 1) step = 0;
    timer = window.setInterval(() => {
      if (step === steps.length - 1) {
        autoplay = false;
        pause();
        return;
      }
      step += 1;
      render();
    }, 2800);
    render();
  }

  function move(offset) {
    autoplay = false;
    step = Math.max(0, Math.min(steps.length - 1, step + offset));
    pause();
  }

  play.addEventListener('click', () => {
    autoplay = timer === undefined;
    if (autoplay) start();
    else pause();
  });
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      autoplay = false;
      pause();
    }
  });
  sageLoop.querySelector('[data-sage-controls]').hidden = false;
  render();

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && autoplay) start();
    else if (!entry.isIntersecting) pause();
  }, { threshold: 0.15 });
  observer.observe(sageLoop);
}
