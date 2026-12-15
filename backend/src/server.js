import "dotenv/config";
import app from "./app.js";
import prisma from "./config/prisma.js";

const PORT = Number(process.env.PORT || 5000);

const startServer = async () => {
    try {
        // Connect to MySQL
        await prisma.$connect();

        console.log("MySQL connected successfully");

        // Start Express server
        app.listen(PORT, "0.0.0.0",() => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Failed to start server:",
            error.message
        );

        await prisma.$disconnect();

        process.exit(1);
    }
};

startServer();