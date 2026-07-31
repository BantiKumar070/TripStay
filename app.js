if(process.env.NODE_ENV != "production") {
    require('dotenv').config();
}


const express = require("express");
const mongoose = require("mongoose");
const app = express();
const listning = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const expressError = require("./utils/ExpressError.js");
const wrapAsync = require("./utils/wrapAsync.js");
const session = require("express-session"); // For Session
const flash = require("connect-flash"); // For Showing Flash Message
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");



const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const locationRouter = require("./routes/location.js");


app.use(express.urlencoded({ extended: true })); // For form-encoded data
app.use(express.json()); // For JSON payloads


main()
.then(()=>{
    console.log("connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}
app.set("view engine" , "ejs"); //set ejs to view engine
app.set("views", path.join(__dirname,"views")); //set views directory
app.use(methodOverride("_method")); //use methodOverride
app.engine("ejs" , ejsMate); //use ejsMate
app.use(express.static(path.join(__dirname,"/public"))); //use public folder

// For Craeting Session 
const sessionOptions = {
    secret : "mysupersecretcode",
    resave : false,
    saveUninitialized : true,
    cookie: {
        expires : Date.now() * 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    }
};

// app.get("/",(req,res)=>{
//     res.send("this is the home page");
// });


app.use(session(sessionOptions));
app.use(flash());  // for Flash Message

// For Initialize Passport For Login & Authentation & Authorization 
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser()); // For Storing User related Data in Sessiom
passport.deserializeUser(User.deserializeUser());// For Removing User related Data in Sessiom

//middleware for flash
app.use((req,res,next)=> {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user; // for accessing this file in navbar.js 
    res.locals.isLoggedIn = req.isAuthenticated(); // for authoncation
    next();
});

// for map middleware
app.use((req,res,next)=> {
    res.locals.GEOAPIFY_API_KEY = process.env.MAP_API_KEY;
    next();
});



app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/",userRouter);
app.use("/listings/homes",listingRouter);
app.use("/api/location",locationRouter);



app.get("/demouser",async (req,res)=> {

    let fakeUser = new User({
        email : "student@123gmail.com",
        username : "delta-student",
    })

    let registerUser = await User.register(fakeUser , "virat@121");
    res.send(registerUser);
});


app.all("*",(req,res,next)=>{
    next(new expressError(404,"page not found"));
});

app.use((err,req,res,next)=>{
    let {statuscode = 400 , message = "Image size should be less than 2 MB" } = err; 
    res.status(statuscode).render("error.ejs",{message});
});

app.use((err,req,res,next)=>{
    let {statuscode = 500 , message = "page not found" } = err; 
    res.status(statuscode).render("error.ejs",{message});
    // res.status(statuscode).send(message);
});



app.listen(8080,()=>{
    console.log("listning on post 8080");
});

