/**
 * Theme Switcher Module - Handles reading user preference from localStorage
 * and toggling the 'data-theme' attribute on the document root.
 */
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.c-nav__theme-btn');
  if (!buttons.length) return;

  const root = document.documentElement;
  const osLight = matchMedia('(prefers-color-scheme: light)');
  const current = () =>
    root.getAttribute('data-theme') || (osLight.matches ? 'light' : 'dark');

  function render(theme) {
    const toDark = theme === 'light';
    buttons.forEach(btn => {
      const icon = btn.querySelector('[class*="ph-"]');
      if (icon) {
        icon.classList.toggle('ph-moon', toDark);
        icon.classList.toggle('ph-sun', !toDark);
      }
      btn.setAttribute('aria-label', toDark ? 'Switch to dark theme' : 'Switch to light theme');
    });
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('ouroboros-theme', theme); } catch (e) { }
    render(theme);
  }

  render(current());
  buttons.forEach(btn =>
    btn.addEventListener('click', () => apply(current() === 'dark' ? 'light' : 'dark')));
  osLight.addEventListener('change', () => render(current()));
});
