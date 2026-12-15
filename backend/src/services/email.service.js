import nodemailer from "nodemailer";

import {
    getMailTransporter
} from "../config/mail.js";


// Send password reset email
export const sendPasswordResetEmail = async (
    email,
    resetToken
) => {

    // Step 1: Get email transporter
    const transporter =
        await getMailTransporter();


    // Step 2: Create password reset URL
    const resetUrl = new URL(
        "/reset-password",
        process.env.FRONTEND_URL
    );

    resetUrl.searchParams.set(
        "token",
        resetToken
    );


    // Step 3: Get token expiration
    const expiresIn =
        process.env.PASSWORD_RESET_EXPIRES_MINUTES || 15;


    // Step 4: Send email
    const info = await transporter.sendMail({

        from: process.env.MAIL_FROM,

        to: email,

        subject: "Reset your password",

        text: `
Hello,

We received a request to reset your password.

Open the following link to reset your password:

${resetUrl.toString()}

This link expires in ${expiresIn} minutes.

If you did not request a password reset,
you can safely ignore this email.

Full Stack Auth Team
        `,
    });


    // Step 5: Development-only email preview
    if (
        process.env.NODE_ENV === "development" &&
        process.env.MAIL_MODE === "ethereal"
    ) {

        const previewUrl =
            nodemailer.getTestMessageUrl(info);

        if (previewUrl) {

            console.log(
                "Password reset email preview:",
                previewUrl
            );
        }
    }
};