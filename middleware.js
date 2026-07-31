const Listing = require("./models/listing.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema , reviewSchema }  = require("./schema.js");
const Review = require("./models/review.js");

//For Authencated User
module.exports.isLoggedIn = (req,res,next)=> {
    console.log(req.path, "..", req.originalUrl);
    console.log(req.user);
    if(!req.isAuthenticated()) { // check user already login or not in our website
        req.session.redirectUrl = req.originalUrl; // For Getting Original Url
        req.flash("error", "You must be logged in to Create Listing!");
        return res.redirect("/login");  // we use return statement for stop function after return not run next code 
    }
    next();
};

module.exports.saveRedirectuUrl = (req,res,next)=> {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req,res,next)=> {
    let {id} = req.params;
    const findListing = await Listing.findById(id);
    if(!findListing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not the owner of this Listing!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

//validate Listing
module.exports.validateListing = (req,res,next)=>{
    const { error }  =  listingSchema.validate(req.body);

    if( error ) {
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else{ 
        next();
    }
};

//validate review
module.exports.validateReview = (req, res, next) => {
    // console.log("Request Body:", req.body); // Log the request body to debug
    const { error } = reviewSchema.validate(req.body);
    
    if (error) {
        let errorMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errorMsg);
    } else {
        next();
    }
};


module.exports.isReviewAuthor = async (req,res,next)=> {
    let {id , reviewId} = req.params;
    const findReview = await Review.findById(reviewId);
    if(!findReview.author._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not the author of this review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};
