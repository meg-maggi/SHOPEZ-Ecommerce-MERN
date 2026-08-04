const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("SHOPEZ Backend Server Running");
});

// Port
const PORT = process.env.PORT || 5000;

// Server Start
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});