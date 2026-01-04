const User = require("../models/User");
const { loginUser, logoutUser } = require("../middleware/auth");


const signupPage = (req, res) => {
  res.render("signup");
};

const loginPage = (req, res) => {
  res.render("login", { error: null }); 
};


const signup = async (req, res) => {
  await User.create(req.body);
  res.redirect("/login");
};


const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    loginUser();
    res.redirect("/home");
  } else {
    
    res.render("login", {
      error: "Invalid email or password"
    });
  }
};


const home = (req, res) => {
  res.render("home");
};

const logout = (req, res) => {
  logoutUser();
  res.redirect("/login");
};

module.exports = {
  signupPage,
  loginPage,
  signup,
  login,
  home,
  logout
};
