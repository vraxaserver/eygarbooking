import { buildApp } from "./app.js";
import { connectMongo } from "./db/mongo.js";
import { config } from "./config/index.js";

process.on("unhandledRejection", (reason) => {
    console.error("Unhandled Rejection:", reason);
});

process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
});

async function main() {
    try {
        await connectMongo(config.mongoUri);
        console.log("Connected to MongoDB");
    } catch (err) {
        console.error("MongoDB connection warning:", err.message);
    }

    const app = buildApp();
    app.listen(config.port, "0.0.0.0", () => {
        console.log(`Booking service listening on 0.0.0.0:${config.port}`);
    });
}

main().catch((err) => {
    console.error("Fatal startup error:", err);
});
