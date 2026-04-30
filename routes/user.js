const express = require('express');
const routes = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");

const userController = require("../controllers/users.js");

routes.get("/signup",userController.renderSignupForm);

routes.post("/signup", wrapAsync(userController.signUp));

routes.get("/login",userController.renderLoginForm);

routes.post("/login",saveRedirectUrl,passport.authenticate("local",{
       failureRedirect : '/login',
       failureFlash : true,
}),userController.Login);

routes.get("/logout",userController.Logout);

module.exports = routes;
