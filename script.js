
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a link
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !message) {
        formMessage.style.color = "#ff4444";
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.style.color = "#ff4444";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        formMessage.style.color = "#ff4444";
        formMessage.textContent = "Please enter a valid phone number.";
        return;
    }

    formMessage.style.color = "#4ade80";
    formMessage.textContent =
        "Thank you, " + name + "! Your form is ready.";

    contactForm.reset();
});
