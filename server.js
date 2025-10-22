require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const dbConnection = require("./database/connection");
const authRouter = require("./routes/auth-routes");

// connect to database
dbConnection();

// middlewares
app.use(express.json());
// routes
app.use("/api/v1/auth", authRouter);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
