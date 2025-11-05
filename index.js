const express = require("express");
const cors = require("cors");
const path = require("path");

// Configuration and Database imports
const db = require("./src/configs/db");
const config = require("./src/configs/config");

// Route imports
const authRoute = require("./src/routes/authRoutes");

// Initialize Express app
const app = express();

// --- MIDDLEWARE SETUP ---

// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to serve static files (e.g., uploaded images)
// Assuming public folder is at the root and contains subfolders like 'profileImage'
app.use(express.static(path.join(__dirname, 'public')));

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// --- DATABASE CONNECTION ---

// Connect to MongoDB
db.connect();

// --- API ROUTES ---

// Auth Routes: /api/auth/v1/...
app.use("/api/auth/v1", authRoute);

// Simple root route
app.get("/", (req, res) => {
    res.status(200).send("Welcome to the Blog App Backend API!");
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});


// --- SERVER STARTUP ---

const port = config.PORT;

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log(`Press CTRL+C to stop the server`);
});