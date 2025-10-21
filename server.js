require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const dbConnection = require("./database/connection");
const authRouter = require("./routes/auth-routes");

// connect to database
dbConnection();

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
