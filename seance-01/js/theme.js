const boutonTheme = document.querySelector('#boutonTheme');

boutonTheme.addEventListener('click', () => {
    const sombre = document.documentElement.getAttribute('data-bs-theme') !== 'dark';
    document.documentElement.setAttribute('data-bs-theme', sombre ? 'dark' : 'light');
    boutonTheme.setAttribute('aria-pressed', String(sombre));
    boutonTheme.classList.toggle('active', sombre);
});
