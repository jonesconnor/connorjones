const root = document.documentElement;
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
let theme = preferredTheme;

try {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    theme = savedTheme;
  }
} catch {
  // Apply the system preference when browser storage is unavailable.
}

root.dataset.theme = theme;

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme-toggle');

  function updateButton() {
    button.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateButton();

    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // The current page still switches themes without browser storage.
    }
  });

  updateButton();
  button.hidden = false;
});
