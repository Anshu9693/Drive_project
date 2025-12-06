const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

router.get("/register", (req, res) => {});

router.post(
  "/register",
  body("email").trim().isLength({ min: 13 }),
  body("userName").trim().isLength({ min: 5 }),
  body("password").trim().isLength({ min: 5 }),
  async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        error: error.array(),
        message: "failed",
      });
    }

    const { userName, email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      userName: userName,
      email: email,
      password: hashPassword,
    });
    res.status(200).json({
      message: "success",
      user: user,
    });
    res.render("home");
  }
  
);

router.get("/login", (req, res) => {
  res.render("login");
});

router.post(
  "/login",
  body("userName").trim().isLength({ min: 5 }),
  body("password").trim().isLength({ min: 5 }),
  async (req, res) => {
    const { userName, password } = req.body;

    const user = await userModel.findOne({
      userName: userName,
    });

    if (!user) {
      return res.status(401).json({ message: "user not found" });
    }

    const error = validationResult(req);

    if (!error.isEmpty()) {
      return res.status(400).json({
        error: error.array(),
        message: "failed",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "unauthorized" });
    }

    const token = jwt.sign(
      { UserId: user._id, userName: user.userName, email: user.email },
      process.env.JWT_SECRET
    );

    res.cookie("token", token);
    return res.redirect("/home");
  }
);

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/user/login");
});

module.exports = router;
