const express = require("express");
const router = express.Router();
const axios = require("axios");

// router.get("/", async(req,res)=> {

//     const {lat , lon} = req.query;
//     console.log("latitude", lat);
//     console.log("lotitude", lon);
    
//     const apikey = process.env.MAP_API_KEY;

//     const URL = `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}$apiKey=${apikey}`;

//     console.log("URL:", URL);
//     console.log("API Key:", apikey);

//     const response = await axios.get(url);
//     console.log(response.data);

//     res.send(response.data);
    
// });

router.get("/", async (req, res) => {

    try {

        const { lat, lon } = req.query;

        const apikey = process.env.MAP_API_KEY;
        const url = `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&apiKey=${apikey}`;

        const response = await axios.get(url);

        const properties = response.data.features[0].properties;

        // Destructuing
        const {
            country,
            state,
            state_district,
            city
        } = properties;

        console.log(country);
        console.log(state);
        console.log(state_district);
        console.log(city);


    } catch (err) {

        console.log("ERROR:", err.response?.data || err.message);

        res.status(500).send("API Error");

    }

});

module.exports = router;