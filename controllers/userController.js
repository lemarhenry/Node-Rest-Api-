const { default: mongoose } = require("mongoose");
const User = require("../models/userModel");
const PRIVATE_KEY = process.env.PRIVATE_KEY;

const jwt = require("jsonwebtoken");

//create Token to be used for authentication
//_id is just to keep the standard of mongodb
const createToken = (_id) => {
  return jwt.sign({ _id: _id }, PRIVATE_KEY, { expiresIn: "3days" });
};

// All users
const allUsers = async (req, res) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    res.status(200).json({ message: "This is All of the users", users });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const user = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ error: "This is not a valid User Id" });
  }
  const user = await User.findById(id);

  if (!user) {
    return res.status(404).json({ error: "No user found" });
  }
  try {
    res.json({ user });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//login user
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.login(email, password);

    const token = createToken(user._id);
    const username = user.username;
    res.status(200).json({ username, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//signup a new user
const signupUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const user = await User.signup(username, email, password);

    const token = createToken(user._id);

    res.status(200).json({ user, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { loginUser, signupUser, allUsers, user };
