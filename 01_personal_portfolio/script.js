
/* ========================================
   1. MOBILE NAVIGATION
======================================== */

// Get menu button and navigation elements
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {

    // Toggle open class
    nav.classList.toggle("open");

    // Check whether menu is open
    const isOpen = nav.classList.contains("open");

    // Update accessibility attribute
    menuBtn.setAttribute("aria-expanded", isOpen);

    // Change hamburger icon
    menuBtn.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
const navLinks = nav.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


/* ========================================
   2. AUTOMATIC COPYRIGHT YEAR
======================================== */

// Get current year
const currentYear = new Date().getFullYear();

// Display year in footer
document.getElementById("year").textContent = currentYear;


/* ========================================
   3. CONTACT FORM VALIDATION
======================================== */

// Get contact form
const contactForm = document.getElementById("contactForm");

// Get form message element
const formMessage = document.getElementById("formMessage");

// Listen for form submission
contactForm.addEventListener("submit", function (event) {

    // Prevent page reload
    event.preventDefault();

    // Get user input values
    const name = contactForm.elements["name"].value.trim();

    const email = contactForm.elements["email"].value.trim();

    const message = contactForm.elements["message"].value.trim();

    // Check empty fields
    if (!name || !email || !message) {

        formMessage.textContent = "Please fill in all fields.";

        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";

        return;
    }

    // Display successful validation message
    formMessage.textContent =
        "Your details are valid! Connect an email service to send your message.";

    // Reset form fields
    contactForm.reset();

});


/* ========================================
   4. CLOSE MENU WHEN CLICKING OUTSIDE
======================================== */

document.addEventListener("click", function (event) {

    // Check if click happened outside menu and button
    if (
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        // Close navigation
        nav.classList.remove("open");

        // Reset menu button
        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});
