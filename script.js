// ==========================
// WEBSITE BY MOHAMMED AMIN
// ==========================

// Smooth appearance
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Active menu while scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// Card animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});

// Profile Image Effect

const profile = document.querySelector(".hero-image img");

profile.addEventListener("mousemove", () => {

    profile.style.transform = "scale(1.03)";

});

profile.addEventListener("mouseleave", () => {

    profile.style.transform = "scale(1)";

});

// Console Message

console.log("Welcome to Mohammed Amin Portfolio 🚀");