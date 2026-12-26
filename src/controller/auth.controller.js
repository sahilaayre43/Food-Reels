const userModel = require("../model/user")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function setAuthCookie(res, userId) {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000,
  });
}

async function registerUser(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email, and password are required.",
      });
    }

    const isUserAlreadyExists = await userModel.findOne({ email });
    if (isUserAlreadyExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({ username, email, password: hashedPassword });
    setAuthCookie(res, user._id);

    return res.status(201).json({
      message: "User registered successfully.",
      user: { username, email },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to register user.",
      error: error.message,
    });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    setAuthCookie(res, user._id);

    return res.status(200).json({
      message: "Login successful.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to log in.",
      error: error.message,
    });
  }
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({
    message: "User logged out successfully"
  });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser
};