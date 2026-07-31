const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectuUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

//For Render SignUp Pages & SignUp response
router
    .route("/signup")
    .get(userController.renderSignUpForm)
    .post(wrapAsync(userController.signUp));


//Render Login Pages & // For authenticate User and Handle Post Route
router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(saveRedirectuUrl, // for remember the original path 
    passport.authenticate("local", { // passport.authenticate is the middleware , Firstly check username is already exist or not !
        failureRedirect: "/login",
        failureFlash: true,
    }),
    userController.Login
);

// For LogOut User
router.get("/logout", userController.LogOut);





module.exports = router;