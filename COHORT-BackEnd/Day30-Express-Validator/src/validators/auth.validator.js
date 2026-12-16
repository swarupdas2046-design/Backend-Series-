import { body } from "express-validator";
export const registerValidator = [
  body("name")
    .isString()
    .withMessage("Name must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 3, max: 12 })
    .withMessage("Name must be between 3 and 12 characters"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isString()
    .withMessage("Email must be a string")
    .bail()
    .trim()
    .isEmail()
    .withMessage("Email must be a valid email address")
    .bail()
    .normalizeEmail(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ min: 6, max: 12 })
    .withMessage("Password must be between 6 and 12 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).+$/)
    .withMessage(
      "Password must contain at least one uppercase, one lowercase, one number and one special character",
    ),
];

export const loginValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is Required")
    .bail()
    .isString()
    .withMessage("Email must be a string")
    .bail()
    .toLowerCase()
    .trim()
    .isEmail()
    .withMessage("Email must be a valid email address")
    .bail()
    .normalizeEmail(),

  body("password")
    .notEmpty()
    .withMessage("Password id Required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ max: 12, min: 6 })
    .withMessage("Password must be between 6 and 12 characters")
    .isStrongPassword({
      minLength: 6,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
    .withMessage(
      "Please enter a strong password"
      // "Password must contain at least one uppercase, one lowercase, one number and one special character",
    ),
];
