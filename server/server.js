
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import MongoDB connection
const connectDB = require("./config/db");

// Create Express application
const app = express();

// Import task routes
const taskRoutes = require("./routes/taskRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TaskMate Backend is running successfully!"
    });
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// Start server
const startServer = async () => {
    try {

        // Connect to MongoDB first
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error(
            "Server startup failed:",
            error.message
        );

        process.exit(1);
    }
};

startServer();
