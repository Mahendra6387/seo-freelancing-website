
// Automatically update copyright year
const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

// Mobile navigation menu
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

// Contact form submission
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitBtn = contactForm.querySelector(
            'button[type="submit"]'
        );

        const formData = new FormData(contactForm);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            website: formData.get("website"),
            service: formData.get("service"),
            message: formData.get("message"),
            company_website: formData.get("company_website")
        };

        if (formStatus) {
            formStatus.textContent = "Sending your message...";
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
        }

        try {
            const response = await fetch(
                "https://seo-portfolio-backend.onrender.com/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Message could not be sent.");
            }

            if (formStatus) {
                formStatus.textContent =
                    "Message sent successfully! Thank you for contacting me.";
            }

            contactForm.reset();

        } catch (error) {
            console.error("Contact Form Error:", error);

            if (formStatus) {
                formStatus.textContent =
                    "Message could not be sent. Please try again later.";
            }

        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message ↗";
            }
        }
    });
}
