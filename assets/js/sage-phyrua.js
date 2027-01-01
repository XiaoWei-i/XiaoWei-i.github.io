const sageLoop = document.querySelector('[data-sage-loop]');

if (sageLoop && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cues = [...sageLoop.querySelectorAll('[data-active-steps]')].map(element => ({
    element,
    steps: element.dataset.activeSteps.split(' '),
  }));

  function highlight(step) {
    cues.forEach(({ element, steps }) => {
      element.classList.toggle('is-active', steps.includes(String(step)));
    });
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    sageLoop.classList.add('is-playing');
    let step = 0;
    highlight(step);
    const timer = window.setInterval(() => {
      step += 1;
      if (step < 6) highlight(step);
      else {
        window.clearInterval(timer);
        sageLoop.classList.remove('is-playing');
      }
    }, 2800);
  });

  observer.observe(sageLoop);
}
