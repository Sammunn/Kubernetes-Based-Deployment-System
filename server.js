const express = require("express");

const app = express();

const PORT = 3000;

// Serve frontend files
app.use(express.static("public"));

// Homepage
app.get("/", (req, res) => {
    res.send("Welcome to Kubernetes Deployment System!");
});

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Healthy",
        message: "Application is running successfully!"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});