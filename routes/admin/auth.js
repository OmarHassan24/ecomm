const express = require("express");

const { handelErrors } = require("./middlewares");
const usersRepo = require("../../repositories/user.js");
const signupTemp = require("../../views/admin/auth/signup");
const signinTemp = require("../../views/admin/auth/signin");
const { check } = require("express-validator");
const {
  requireEmail,
  requirePassword,
  requirePasswordConfirmation,
  requireExistEmail,
  requiredValidPasswordForUser,
} = require("./validation");
const signup = require("../../views/admin/auth/signup");

const router = express.Router();

router.get("/signup", (req, res) => {
  res.send(signupTemp({ req }));
});

router.post(
  "/signup",
  [requireEmail, requirePassword, requirePasswordConfirmation],
  handelErrors(signupTemp),
  async (req, res) => {
    const { email, password } = req.body;
    const user = await usersRepo.create({ email, password });

    req.session.userId = user.id;

    res.redirect("/admin/products");
  }
);

router.get("/signout", (req, res) => {
  req.session = null;
  res.send("You are logged out");
});

router.get("/signin", (req, res) => {
  res.send(signinTemp({}));
});

router.post(
  "/signin",
  [requireExistEmail, requiredValidPasswordForUser],
  handelErrors(signinTemp),
  async (req, res) => {
    const { email } = req.body;
    const user = await usersRepo.getOnBy({ email });

    req.session.userid = user.id;
    res.redirect("/admin/products");
  }
);

module.exports = router;
