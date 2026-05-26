import "dotenv/config";
import dns from "node:dns";
import express from "express";

// Fixes MongoDB Atlas SRV lookup on some Windows networks
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");
import { createServer } from "node:http";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
connectToSocket(server);

const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        console.error("MONGODB_URI is missing. Copy backend/.env.example to backend/.env");
        process.exit(1);
    }

    const connectionDb = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${connectionDb.connection.host}`);

    server.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
};

start().catch((err) => {
    console.error("Failed to start server:", err.message);
    process.exit(1);
});
