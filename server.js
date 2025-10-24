require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const dbConnection = require("./database/connection");
const authRouter = require("./routes/auth-routes");
const readingProgressRouter = require("./routes/reading-progress-routes");
const authMiddleware = require("./middlewares/auth-middleware");
const helmet = require("helmet");
const cors = require("cors");
const rateLimiter = require("express-rate-limit");

// connect to database
dbConnection();

// middlewares
app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(
  rateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);
// routes
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Book Reading Progress Tracker API",
  });
});
app.use("/api/v1/auth", authRouter);

app.use("/api/v1/reading-progress", authMiddleware, readingProgressRouter);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
