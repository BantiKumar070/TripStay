const initData = require("./data.js");
const mongoose = require("mongoose");
const listning = require ("../models/listing.js");

main()
.then(()=>{
    console.log("connected to DB");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async ()=>{
    await listning.deleteMany({});
    initData.data = initData.data.map((obj)=> ({...obj, owner: "6a17dc4d53f5e9a47c837388"}));
    await listning.insertMany(initData.data);
    console.log(initData.data);
    console.log("data was initialized");
}

initDB();