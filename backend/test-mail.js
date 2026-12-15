import "dotenv/config";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,

    port: Number(process.env.SMTP_PORT),

    secure: process.env.SMTP_SECURE === "true",

    requireTLS: true,

    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

async function testMail() {
    try {
        // Verify SMTP connection
        await transporter.verify();

        console.log("SMTP connection successful");

        // Send test email
        const info = await transporter.sendMail({
            from: process.env.MAIL_FROM,

            to: process.env.SMTP_USER,

            subject: "Full Stack Auth - SMTP Test",

            text: "Congratulations! Your Nodemailer SMTP configuration is working.",

            html: `
                <div style="font-family: Arial; padding: 30px;">
                    <h1 style="color: green;">
                        Email Test Successful!
                    </h1>

                    <p>Hello Aravind,</p>

                    <p>Your Node.js backend successfully sent
                    an email using Nodemailer and Gmail SMTP.</p>

                    <p>Full Stack Auth Project</p>
                </div>
            `
        });

        console.log("Email sent successfully");
        console.log("Message ID:", info.messageId);
        console.log("Accepted:", info.accepted);
        console.log("Rejected:", info.rejected);

    } catch (error) {
        console.error("Email sending failed");
        console.error(error.message);
        process.exitCode = 1;
    }
}

testMail();