function filterMenu(category, button) {
    document.getElementById('grid').className = 'row filter-' + category;
    document.querySelector('#filters .active').classList.remove('active');
    button.classList.add('active');
}
function showDetails(button) {
    const item = button.parentElement;
    document.getElementById('modalTitle').textContent = item.querySelector('h5').textContent;
    document.getElementById('modalImg').src = item.querySelector('img').src;
    document.getElementById('modalImg').alt = item.querySelector('img').alt;
    document.getElementById('modalDesc').textContent = button.dataset.desc;
}
function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeBtn.textContent = dark ? 'Day' : 'Night';
}

applyTheme(localStorage.getItem('theme') === 'dark');

themeBtn.addEventListener('click', function () {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});