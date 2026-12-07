
// Automatically update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile navigation menu
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');

// Open and close menu
menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
});

// Close menu when any navigation link is clicked
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
    });
});

// Contact Form Backend Integration
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// Replace this URL with your Render backend URL after deployment
const API_URL = 'YOUR_RENDER_BACKEND_URL/api/contact';

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            website: document.getElementById('website').value.trim(),
            service: document.getElementById('service').value,
            message: document.getElementById('message').value.trim(),
            company_website: contactForm.querySelector('[name="company_website"]').value
        };

        try {
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            formStatus.textContent = 'Sending your message...';

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Message could not be sent.');
            }

            formStatus.textContent = 'Thank you! Your message has been sent successfully.';
            contactForm.reset();

        } catch (error) {
            console.error('Contact Form Error:', error);
            formStatus.textContent = 'Unable to send your message. Please try again later.';
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

// Contact Form Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const status = document.getElementById("formStatus");
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        const formData = Object.fromEntries(new FormData(contactForm));

        try {
            const response = await fetch(
                "https://seo-portfolio-backend.onrender.com/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Message could not be sent.");
            }

            status.textContent = "Message sent successfully!";
            status.style.color = "green";
            contactForm.reset();

        } catch (error) {
            status.textContent = error.message || "Something went wrong. Please try again.";
            status.style.color = "red";

        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

