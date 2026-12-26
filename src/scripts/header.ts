const root = document.documentElement;
const themeButton = document.querySelector<HTMLButtonElement>('#theme')!;
const menuButton = document.querySelector<HTMLButtonElement>('#menu')!;
const sheet = document.querySelector<HTMLElement>('#sheet')!;
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function savedTheme(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null; // storage blocked by the browser
  }
}

function applyTheme(dark: boolean): void {
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? '#4B102F' : '#FFF7FB');
}

applyTheme(root.dataset.theme === 'dark');
let chosen = savedTheme() !== null;

themeButton.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  applyTheme(dark);
  chosen = true;
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // The choice then lasts only for this page.
  }
});

// Without an explicit choice, here or in another tab, keep following the device.
systemDark.addEventListener('change', (e) => {
  if (chosen) return;
  const saved = savedTheme();
  applyTheme(saved ? saved === 'dark' : e.matches);
});

function setMenu(open: boolean): void {
  sheet.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
sheet.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('click', (e) => {
  if (!sheet.hidden && !(e.target as Element).closest('header')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !sheet.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
