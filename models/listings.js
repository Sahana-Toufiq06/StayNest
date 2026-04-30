const mongoose = require("mongoose");
const Review = require("./review");
const review = require("./review.js");

const listingSchema = new mongoose.Schema({
       title:{
         type:String,
       },
       description:String,
       image:{
         url:String,
         filename:String,   
       },
       price:Number,
       location:String,
       country:String,
       review :[
         {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Review",
         }
       ],
       owner:
        {
          type:mongoose.Schema.Types.ObjectId,
          ref:"User",
        },
        geometry: {
            type: {
                  type: String,
                  enum: ["Point"],
                  default: "Point"
            },
            coordinates: [Number]
        },
        amenities:{
           type:[String],
           enum:[
              "Trending","Rooms","IconicCities","AmazingPool","Cabines","Beach","Luxury","Farms","Arctic","Domes","Breakfast"
           ],
        },
});

// while deleting the listing need to delete it along with the reviews we use this 

listingSchema.post("findOneAndDelete" , async(listing)=>{
      if(listing){
           await Review.deleteMany({_id: { $in :listing.review}});
      }
});

const listing = mongoose.model("listing",listingSchema);
module.exports = listing;