const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const authMiddleware = async (req, res, next) => {
  try {
    const requestHeader = req.headers;
    const token = requestHeader.authorization.split(" ")[1];
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "token have to be provided",
      });
    }
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next(); 
  } catch (e) {
    console.log(
      "Invalid token. Make sure to add the correct one! " + e.message
    );
    res.status(400).json({
      success: false,
      message: "Invalid token. Make sure to add the correct one!",
    });
  }
};

module.exports = authMiddleware;
