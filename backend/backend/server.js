
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.send('SEO Portfolio Backend is Running!');
});

app.post('/api/contact', async (req, res) => {
    try {
        const {
            name,
            email,
            website,
            service,
            message,
            company_website
        } = req.body;

        if (company_website) {
            return res.status(400).json({
                message: 'Invalid submission.'
            });
        }

        if (!name || !email || !service || !message) {
            return res.status(400).json({
                message: 'Please fill all required fields.'
            });
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD
            }
        });

        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject: `New Website Inquiry from ${name}`,
            text: `
Name: ${name}
Email: ${email}
Website: ${website || 'Not provided'}
Service: ${service}

Message:
${message}
            `
        });

        res.status(200).json({
            message: 'Your message has been sent successfully!'
        });

    } catch (error) {
        console.error('Email Error:', error);

        res.status(500).json({
            message: 'Unable to send message. Please try again later.'
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

