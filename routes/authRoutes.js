const express = require("express");
const router = express.Router();

const {
  signupPage,
  loginPage,
  signup,
  login,
  home,
  logout
} = require("../controllers/authController");

const { isAuth } = require("../middleware/auth");

router.get("/", signupPage);
router.get("/signup", signupPage);
router.get("/login", loginPage);

router.post("/signup", signup);
router.post("/login", login);


router.get("/home", isAuth, home);


router.get("/logout", logout);

module.exports = router;
