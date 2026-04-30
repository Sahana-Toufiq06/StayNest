const mongoose = require("mongoose");
const initData = require("./data.js");
const listing = require("../models/listings.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/StayNest";
main()
     .then(()=>{
        console.log("connected to DB");
     })
     .catch((err)=>{
        console.log(err);
     });

async function main(){
       await mongoose.connect(MONGO_URL);
}

const initDB = async ()=>{
      await listing.deleteMany({});  //deletes all old data
      // Used to add one more data 
      initData.data = initData.data.map((obj) => ({...obj , owner : '69afaf4ac90b301078ba0ea7'}));
      await listing.insertMany(initData.data); //initalizing new data -- initData.data(initdata 's obj is data)
      console.log("data was initalized");
}
initDB();
