const register = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Register a user",
  });
};

const login = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Login a user",
  });
};

module.exports = { register, login };
