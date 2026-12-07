
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("SEO Portfolio Backend is Running!");
});

app.post("/api/contact", async (req, res) => {
    try {
        const {
            name,
            email,
            website,
            service,
            message,
            company_website
        } = req.body;

        // Spam protection
        if (company_website) {
            return res.status(200).json({
                success: true,
                message: "Message received."
            });
        }

        if (!name || !email || !service || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: `"SEO Portfolio Website" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `New Website Enquiry from ${name}`,
            text: `
Name: ${name}
Email: ${email}
Website: ${website || "Not provided"}
Service: ${service}

Message:
${message}
            `
        });

        res.status(200).json({
            success: true,
            message: "Your message has been sent successfully!"
        });

    } catch (error) {
        console.error("Email Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to send message. Please try again later."
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});

