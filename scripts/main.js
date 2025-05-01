const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "&uarr;";
scrollBtn.setAttribute("id", "scroll-btn");
document.body.appendChild(scrollBtn);

const scrollDisplay = function() {
    window.scrollY > 300
    ? scrollBtn.classList.add("show")
    : scrollBtn.classList.remove("show");
};

window.addEventListener("scroll", scrollDisplay);

const ScrollWindow = function() {
    if (window.scrollY != 0) {
        setTimeout(function () {
            window.scrollTo(0, window.scrollY - 50);
            ScrollWindow();
        }, 10);
    }
};

scrollBtn.addEventListener("click", ScrollWindow);

const burger = document.querySelector('.burger-icon');
const lines = document.querySelectorAll('.burger__line');
const menu = document.querySelector('.header__list');
const links = document.querySelectorAll('.header__link');

function toggleBurgerMenu() {
    menu.classList.toggle('active');
    lines.forEach((line) => line.classList.toggle('active'));
}

function closeMenu() {
    menu.classList.remove('active');
    lines.forEach((line) => line.classList.remove('active'));
};

function closeMenuOnResize() {
    if (window.innerWidth > 599) {
        closeMenu();
    }
}

burger.addEventListener('click', toggleBurgerMenu);
links.forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('resize', closeMenuOnResize);
