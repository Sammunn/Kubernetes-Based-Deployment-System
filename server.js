const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = 3000;

// Dashboard page from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Health check API (pod name shows which replica answered)
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "Healthy",
        message: "Application is running successfully!",
        pod: os.hostname()
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
