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

const burger = document.querySelector()
