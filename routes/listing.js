const express = require("express");
const router = express.Router();
const Listing = require ("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn ,isOwner, validateListing } = require("../middleware.js");
const listingsController = require("../controllers/listings.js");
const multer  = require("multer");
const { storage } = require("../cloudConfig.js")
const upload = multer(
    { 
        storage, 
        limits: {
            fileSize: 5*1024*1024,
        },
    });

// index & Create Route
// Router.route
router
    .route("/")
    .get(wrapAsync(listingsController.index))
    .post(isLoggedIn , upload.single("listing[image]"), validateListing, wrapAsync(listingsController.createListing));

    // .post(, (req,res)=> {
    //     console.log(req.file);
    //     res.send(req.file);
    // });

//New route
router.get("/new",isLoggedIn, listingsController.renderNewForm);

// show homes Listings
router.get("/homes", isLoggedIn, listingsController.home);

//Show & update & delete Route
router
    .route("/:id")
    .get(wrapAsync(listingsController.showListings))
    .put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing , wrapAsync(listingsController.updateListing))
    .delete(isLoggedIn, isOwner, wrapAsync(listingsController.destroyListing));


//edit route
router.get("/:id/edit",isLoggedIn , isOwner ,wrapAsync(listingsController.editForm));



module.exports = router;