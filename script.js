const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

});
const menuButton = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});
const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});
const currentPage = window.location.pathname.split("/").pop();

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active-page");
    }

});
