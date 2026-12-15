import "dotenv/config";

import nodemailer from "nodemailer";


let transporterPromise;


// Create email transporter
const createTransporter = async () => {

    const mailMode =
        process.env.MAIL_MODE || "ethereal";

    // Development test email service
    if (mailMode === "ethereal") {

        if (process.env.NODE_ENV === "production") {
            throw new Error(
                "Ethereal email is not allowed in production"
            );
        }

        const testAccount =
            await nodemailer.createTestAccount();

        const transporter =
            nodemailer.createTransport({

                host: testAccount.smtp.host,

                port: testAccount.smtp.port,

                secure: testAccount.smtp.secure,

                auth: {
                    user: testAccount.user,
                    pass: testAccount.pass,
                },

                connectionTimeout: 10000,

                greetingTimeout: 10000,

                socketTimeout: 15000,
            });

        console.log(
            "Ethereal test email transporter created"
        );

        return transporter;
    }


    // Real SMTP email service
    if (mailMode === "smtp") {

        const {
            SMTP_HOST,
            SMTP_PORT,
            SMTP_SECURE,
            SMTP_USER,
            SMTP_PASS,
        } = process.env;

        if (
            !SMTP_HOST ||
            !SMTP_USER ||
            !SMTP_PASS
        ) {
            throw new Error(
                "SMTP configuration is incomplete"
            );
        }

        return nodemailer.createTransport({

            host: SMTP_HOST,

            port: Number(SMTP_PORT || 587),

            secure: SMTP_SECURE === "true",

            requireTLS: SMTP_SECURE !== "true",

            auth: {
                user: SMTP_USER,
                pass: SMTP_PASS,
            },

            connectionTimeout: 10000,

            greetingTimeout: 10000,

            socketTimeout: 15000,
        });
    }

    throw new Error("Invalid MAIL_MODE");
};


// Reuse the existing transporter
export const getMailTransporter = () => {

    if (!transporterPromise) {

        transporterPromise =
            createTransporter().catch((error) => {

                transporterPromise = undefined;

                throw error;
            });
    }

    return transporterPromise;
};