
// Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

// Contact Form
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all required fields.";
        return;
    }

    formStatus.textContent = "Your enquiry has been submitted!";
    contactForm.reset();
});

// Property Details
const propertyButtons = document.querySelectorAll(".view-btn");

propertyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const property = button.dataset.property;
        alert("You selected: " + property);
    });
});
