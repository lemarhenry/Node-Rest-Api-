const {
  loginUser,
  signupUser,
  allUsers,
  user,
} = require("../controllers/userController");

const express = require("express");

const router = express.Router();

//login

router.post("/login", loginUser);

//signup

router.post("/signup", signupUser);

router.get("/", allUsers);

router.get("/:id", user);

module.exports = router;
