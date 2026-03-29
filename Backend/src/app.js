const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

// BODY PARSERS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MIDDLEWARES
app.use(cors());
app.use(morgan("dev"));

// ROUTES
const authRoutes = require("./routes/auth.routes");
const certificateRoutes = require("./routes/certificate.routes");

// MOUNT ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/certificates", certificateRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend running");
});

// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: "Route not found" 
  });
});

// ERROR HANDLER (must be last)
const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

module.exports = app;
