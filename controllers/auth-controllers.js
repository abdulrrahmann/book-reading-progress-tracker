const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_LIFETIME = process.env.JWT_LIFETIME;

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Couldn't create the user",
      });
    }
    const token = jwt.sign({ name, email, userId: user._id }, JWT_SECRET, {
      expiresIn: JWT_LIFETIME,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully!",
      data: user,
      token,
    });
  } catch (e) {
    console.log("something went wrong: " + e.message);
    res.status(400).json({
      success: false,
      message: "Something went wrong!",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "email and password must be provided",
      });
    }
    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials. Please try again later!",
      });
    }
    const correctPassword = await bcrypt.compare(password, userExist.password);
    if (!correctPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials. Please try again later!",
      });
    }
    const token = jwt.sign(
      { name: userExist.name, email, userId: userExist._id },
      JWT_SECRET,
      { expiresIn: JWT_LIFETIME }
    );
    res.status(200).json({
      success: true,
      message: "User loged successfully!",
      token,
    });
  } catch (e) {
    console.log("Something went wrong. Please try again: " + e.message);
    res.status(400).json({
      success: false,
      message: "Something went wrong!",
    });
  }
};

module.exports = { register, login };
