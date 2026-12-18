
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Mobile menu
menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const open = navMenu.classList.contains("active");

    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", open);

});

// Close menu after navigation
document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Automatic copyright year
document.querySelectorAll("#year").forEach(element => {
    element.textContent = new Date().getFullYear();
});

console.log("Tractor Business Website Loaded!");
