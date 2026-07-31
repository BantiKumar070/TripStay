const User = require("../models/user.js");


module.exports.renderSignUpForm = (req, res) => {
    res.render("./users/signup.ejs");
};

module.exports.signUp = async (req, res) => {

    try {
        let { username, email, password } = req.body;
        const newUser = new User({
            email,
            username,
        });
        let registerUser = await User.register(newUser, password);
        console.log(registerUser);
        req.login(registerUser,(err)=> { // for login user automatically  after signup
            if(err){
                return next(err);
            }
            req.flash("success", "Welcome To Wanderlust!");
            res.redirect("/listings");
        });
    } catch (er) {
        req.flash("error", er.message);
        res.redirect("/signup");
    }

};

module.exports.renderLoginForm = (req,res)=>{ 
    res.render("./users/login.ejs");
};

module.exports.Login = async(req,res)=> {
    req.flash("success","Welcome back to Wanderlust!");
    let redirectUtl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUtl);
};

module.exports.LogOut = (req,res,next)=> {
    req.logOut((err)=> { // logout is a method for logout the user
        if(err) {
            return next(err);
        }
        req.flash("success", "You are logged Out!");
        res.redirect("/listings");
    });
};