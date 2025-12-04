const { check } = require("express-validator");
const usersRepo = require("../../repositories/user");

module.exports = {
  requireTitle: check("title")
    .trim()
    .isLength({ min: 5, max: 40 })
    .withMessage("Must be between 5 and 40 characters"),
  requirePrice: check("price")
    .trim()
    .toFloat()
    .isFloat({ min: 1 })
    .withMessage("Must be a number greater than 1"),

  requireEmail: check("email")
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Must be a valid email")
    .custom(async (email) => {
      const existingUser = await usersRepo.getOnBy({ email });
      if (existingUser) {
        throw new Error("Email in use");
      }
    }),

  requirePassword: check("password")
    .trim()
    .isLength({ min: 4, max: 20 })
    .withMessage("Must be between 4 and 20 characters"),

  requirePasswordConfirmation: check("passwordConfirmation") //passwordConfirmation
    .trim()
    .isLength({ min: 4, max: 20 })
    .withMessage("Must be between 4 and 20 characters")
    .custom((passwordConfirmation, { req }) => {
      if (passwordConfirmation !== req.body.password) {
        throw new Error("password must match");
      }
      return true;
    }),

  requireExistEmail: check("email")
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Must be a valide email")
    .custom(async (email) => {
      const user = await usersRepo.getOnBy({ email });
      if (!user) {
        throw new Error("Email not found ");
      }
    }),

  requiredValidPasswordForUser: check("password")
    .trim()
    .custom(async (password, { req }) => {
      const user = await usersRepo.getOnBy({ email: req.body.email });
      if (!user) {
        throw new Error("Invalid password");
      }
      const passwordComapr = await usersRepo.comparePassword(
        user.password,
        password
      );

      if (!passwordComapr) {
        throw new Error("Invalid password");
      }
    }),
};
