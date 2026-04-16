const Users = require("../models/users.js");
const JWT = require("jsonwebtoken");
const { tokenSignature } = require("../utils/globals.js");
const bcrypt = require("bcrypt");

exports.renderSignUp = (req, res) => {
  res.render("sign-up", { isLoggedIn: global.isLoggedIn });
};

exports.registerUser = async (req, res) => {
  const { userName, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    await Users.insertUser({ userName, password: hashedPassword });
    res.redirect("/");
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).redirect("/error");
  }
};

exports.renderLogin = (req, res) => {
  res.render("login", { isLoggedIn: global.isLoggedIn });
};

exports.validateLogin = (req, res) => {
  const { userName, password } = req.body;

  Users.fetchUserByUsername(userName).then((userCredentials) => {
    if (userCredentials) {
      const isMatch = bcrypt.compare(password, userCredentials.password);

      if (isMatch) {
        const token = JWT.sign({ userName }, tokenSignature);
        req.session.token = token;
        res.redirect("/");
      } else {
        res.redirect("/login");
      }
    } else {
      res.redirect("/login");
    }
  });
};

exports.logout = (req, res) => {
  req.session.destroy(req.session.id);
  res.redirect("/");
};
