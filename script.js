
// ===============================
// i-dle WEBSITE JAVASCRIPT
// ===============================

// MOBILE NAVIGATION

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});

// CONSOLE MESSAGE

console.log("Welcome to Soyeon's World! ♡");
