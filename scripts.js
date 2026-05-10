const themeToggle = document.querySelector('.toggle-btn'),
    toggle = document.querySelector('.toggle'),
    theme = document.querySelector('.body'),
    titleColor = document.querySelector('.title'),
    textColor = document.querySelector('.text'),
    headerDark = document.querySelector('.header'),
    logoDark = document.querySelector('.logo');

themeToggle.addEventListener('click', () => {
    themeToggle.classList.toggle('toggle-btn-dark');
    toggle.classList.toggle('toggle-dark');
    theme.classList.toggle('body-dark');
    titleColor.classList.toggle('title-dark');
    textColor.classList.toggle('text-dark');
    headerDark.classList.toggle ('header-dark');
    logoDark.classList.toggle('logo-dark');
}) 