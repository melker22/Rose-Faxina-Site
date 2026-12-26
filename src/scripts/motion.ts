// Extra motion only. Without this script the page is complete and still.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true;

// Rosita waves once the page is ready. The still picture is the first frame of
// the loop, and it stays if the browser cannot decode the animation.
const mascot = document.querySelector<HTMLImageElement>('img[data-wave]');
if (mascot && !saveData) {
  const still = mascot.src;
  const wave = () => {
    if (calm.matches) {
      mascot.src = still;
      return;
    }
    const next = new Image();
    next.src = mascot.dataset.wave!;
    next.decode().then(
      () => {
        if (!calm.matches) mascot.src = next.src;
      },
      () => {},
    );
  };
  const start = () => {
    wave();
    calm.addEventListener('change', wave);
  };
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}

// Blocks below the fold rise when they come into view.
if (!calm.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.setProperty('--delay', `${Math.min(i, 5) * 80}ms`);
          el.classList.replace('rise-wait', 'rise');
          observer.unobserve(el);
        });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of document.querySelectorAll('.head, .card, .steps li, .extras, .cta-band')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('rise-wait');
    observer.observe(el);
  }
}

// iOS only applies :active styles when the page listens for touches.
document.addEventListener('touchstart', () => {}, { passive: true });

export {};
