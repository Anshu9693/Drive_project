const express = require("express");
const upload = require("../config/multer.config");
const fileModel = require("../models/files.models");
const firebase = require("../config/firebase.config");

const authMiddleware = require("../middlewares/auth");

const Router = express.Router();

Router.get("/", (req, res) => {
  res.redirect("/user/login");
});

Router.get("/home", authMiddleware, async (req, res) => {
  const userFile = await fileModel.find({ user: req.user.UserId });

  console.log(userFile);

  res.render("home", { files: userFile });
});

Router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  async (req, res) => {
    const newFile = await fileModel.create({
      path: req.file.path,
      originalname: req.file.originalname,
      user: req.user.UserId,
    });
    res.status(200).json({
      message: "File uploaded",
      file: newFile,
    });
  }
);

Router.get("/download/:path", authMiddleware, async (req, res) => {
  const file = await fileModel.findOne({
    user: req.user.UserId,
    path: req.params.path,
  });

  if (!file) {
    return res.status(401).json({
      message: "unauthorized",
    });
  }

  const signedURL = await firebase
    .storage()
    .bucket()
    .file(file.path)
    .getSignedUrl({
      action: "read",
      expires: Date.now() + 60 * 1000,
    });

  return res.redirect(signedURL[0]);
});

module.exports = Router;
