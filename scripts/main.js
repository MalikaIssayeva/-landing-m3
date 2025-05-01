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


const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const sliderContent = document.querySelector('.testimonial__section__content');
let currentSlide = 0;
let slideInterval;
let slideDuration = 3000;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, slideDuration);
}

function pauseSlider() {
    clearInterval(slideInterval);
}

showSlide(0);
startSlider();

dots.forEach(dot => {
    dot.addEventListener('click', function() {
        const slideIndex = parseInt(this.getAttribute('data-slide'));
        showSlide(slideIndex);
        pauseSlider();
        startSlider();
    });
});
    
sliderContent.addEventListener('mouseenter', pauseSlider);
sliderContent.addEventListener('mouseleave', startSlider);

sliderContent.addEventListener('touchstart', pauseSlider);
sliderContent.addEventListener('touchend', startSlider);


const faqItems = document.querySelectorAll('.faq__item');
    
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');}
        });
        
        item.classList.toggle('active');
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    function applyTheme(isDarkMode) {
      if (isDarkMode) {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
        themeToggle.checked = true;
      } else {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
        themeToggle.checked = false;
      }
    }
  
    function saveThemePreference(isDarkMode) {
      localStorage.setItem('darkMode', isDarkMode);
    }
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedDarkMode !== null) {
      applyTheme(savedDarkMode === 'true');
    } else {
      const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDarkMode);
      saveThemePreference(prefersDarkMode);
    }
  
    themeToggle.addEventListener('change', function() {
      const isDarkMode = this.checked;
      applyTheme(isDarkMode);
      saveThemePreference(isDarkMode);
    });
  });



