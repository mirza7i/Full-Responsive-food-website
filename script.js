const hamburger = document.querySelector('#hamburger_menu')
const nav_links = document.querySelector('.nav_links')
hamburger.addEventListener('click', () => {
    nav_links.classList.toggle('active')
});
