/**
 * Theme Switcher Module - Handles reading user preference from localStorage
 * and toggling the 'data-theme' attribute on the document root.
 */

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const icon = btn.querySelector('[class*="ph-"]'); // matches ph, ph-fill, ph-bold
  const root = document.documentElement;

  function render(theme) {
    const toDark = theme === 'light';
    if (icon) {
      icon.classList.toggle('ph-moon', toDark);
      icon.classList.toggle('ph-sun', !toDark);
    }
    btn.setAttribute('aria-label', toDark ? 'Switch to dark theme' : 'Switch to light theme');
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('ouroboros-theme', theme); } catch (e) {}
    render(theme);
  }

  render(root.getAttribute('data-theme') || 'dark'); // head script already set it
  btn.addEventListener('click', () =>
    apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
});
