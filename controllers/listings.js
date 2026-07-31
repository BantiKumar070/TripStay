const Listing = require("../models/listing.js");
const axios = require("axios");

module.exports.index = async (req, res) => {
    const allListings = await Listing.find();
    res.render("./listing/index.ejs", { allListings }); // res.render it takes two argument first is templete and second is object
};

//Home Route
module.exports.home = async(req,res)=> {
    const allListingsLocation = await Listing.find();

    const groupedListings = {};

    allListingsLocation.forEach((listing)=> {
        if(!groupedListings[listing.location]){
            groupedListings[listing.location] = [];
        }
        groupedListings[listing.location].push(listing);
    });
    res.render("listing/homes.ejs", { groupedListings });
    
}

module.exports.renderNewForm = (req, res) => {
    res.render("./listing/new.ejs");
};

module.exports.showListings = async (req, res) => {
    let { id } = req.params; // deconstruct the id
    const allLisDta = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author", // Populte the author inside specific reviews thats why we use nasted populate
            },
        }).populate("owner");
    if (!allLisDta) { // when Listing is not available them this flash is executed
        req.flash("error", "Listing You requested for does not exist!");
        res.redirect("/listings");
    }
    res.render("./listing/show.ejs", { allLisDta });
};

module.exports.createListing = async (req, res, next) => { //validateListing

    const location = req.body.listing.location;
    const response = await axios.get(
        `https://api.geoapify.com/v1/geocode/search?text=${location}&format=json&apiKey=${process.env.MAP_API_KEY}`
    );
    const result = response.data.results[0];
    const latitude = result.lat;
    const longitude = result.lon;

    let url = req.file.path;
    let filename = req.file.filename;
    let addNewDb = new Listing(req.body.listing); // in js new call the constructor function like Listing
    addNewDb.owner = req.user._id; // For save unique user id in specific Listings
    addNewDb.image = { url, filename };

    addNewDb.geometry = {
        type : "Point",
        coordinates : [longitude , latitude],
    };
    await addNewDb.save();

    req.flash("success", "New Listing is Created!"); // using flash for flash the message when new listing is created
    console.log("suncessfully save your Data");
    res.redirect("/listings");
};

module.exports.editForm = async (req, res) => {
    let { id } = req.params; // deconstruct the id
    const LisDta = await Listing.findById(id);
    if (!LisDta) {
        req.flash("error", "Listing Your requested for does not exist!");
        res.render("./listing/edit.ejs", { LisDta });
    }

    let originalImageUrl = LisDta.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/,w_250");
    res.render("listing/edit.ejs", { LisDta, originalImageUrl });

};

module.exports.updateListing = async (req, res, next) => { //validateListing
    let { id } = req.params;
    let updLis = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        updLis.image = { url, filename };
        await updLis.save();
    }
    req.flash("success", "Listing Updated!"); // Flash For update
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let DltLis = await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!"); // Flash For Delete
    console.log(DltLis);
    res.redirect("/listings");
};