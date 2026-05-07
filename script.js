
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {

  if (theme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.innerHTML = '☀️';
  } else {
    document.body.classList.remove('light-mode');
    themeToggle.innerHTML = '🌙';
  }

}

const savedTheme = localStorage.getItem('theme') || 'dark';

applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {

  const isLight = document.body.classList.contains('light-mode');

  if (isLight) {
    applyTheme('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    applyTheme('light');
    localStorage.setItem('theme', 'light');
  }

});
