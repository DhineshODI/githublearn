
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all fields.";
        return;
    }

    formStatus.textContent = "Your enquiry submitted successfully!";
    contactForm.reset();
});

const propertyButtons = document.querySelectorAll(".view-btn");

propertyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        alert("Property details coming soon!");
    });
});
