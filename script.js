// Navbar background on scroll
window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.background = "#000";

    } else {

        nav.style.background = "rgba(0,0,0,.6)";

    }

});


// Button hover animation
const btn = document.querySelector("button");

if (btn) {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.1)";

    });


    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

}


// Hamburger menu
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");


// Open / close hamburger
hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    menu.classList.toggle("active");

});


// Close menu when clicking any menu item
const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        menu.classList.remove("active");

    });

});