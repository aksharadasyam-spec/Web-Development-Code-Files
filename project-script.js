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
const SHOP_EMAIL = 'your.email@example.com';   // change this to an address an adult agrees to show
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message'); form.addEventListener('submit', function (event) {
    event.preventDefault();
    const nameOk = nameBox.value.trim().length >= 2;
    const emailOk = emailBox.value.includes('@');
    const messageOk = messageBox.value.trim().length >= 10;
    nameBox.classList.toggle('is-invalid', !nameOk);
    emailBox.classList.toggle('is-invalid', !emailOk);
    messageBox.classList.toggle('is-invalid', !messageOk);
    if (nameOk && emailOk && messageOk) {
        const subject = 'Order from ' + nameBox.value.trim();
        const body = messageBox.value.trim() + '\n\nFrom: ' + emailBox.value.trim();
        window.location.href = 'mailto:' + SHOP_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        form.reset();
    }
});
const hour = new Date().getHours();
let greeting = 'Good evening';
if (hour < 12) greeting = 'Good morning';
else if (hour < 18) greeting = 'Good afternoon';
document.getElementById('greeting').textContent = greeting + ', welcome to Little Bean Cafe';