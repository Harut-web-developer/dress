const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Sync DB
sequelize.sync().then(() => {
    console.log("✅ Tables synced");
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
});