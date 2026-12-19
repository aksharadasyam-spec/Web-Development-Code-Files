// filter the projects. The grid's class decides which cards the CSS hides
function filterProjects(category, button) {
    document.getElementById('grid').className = 'row filter-' + category;
    document.querySelector('#filters .active').classList.remove('active');
    button.classList.add('active');
}

// fill the pop-up with the project whose button was clicked
function showDetails(button) {
    const project = button.parentElement;
    document.getElementById('modalTitle').textContent = project.querySelector('h5').textContent;
    document.getElementById('modalImg').src = project.querySelector('img').src;
    document.getElementById('modalDesc').textContent = button.dataset.desc;
}

// dark mode. Remember the visitor's choice for next time
const themeBtn = document.getElementById('themeBtn');

function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeBtn.textContent = dark ? 'Light' : 'Dark';
}

applyTheme(localStorage.getItem('theme') === 'dark');

themeBtn.addEventListener('click', function () {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// footer year
document.getElementById('year').textContent = new Date().getFullYear();
