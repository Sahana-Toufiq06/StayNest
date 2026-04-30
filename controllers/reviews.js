const listing = require("../models/listings.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req,res)=>{
          let listings = await listing.findById(req.params.id);
          let newListing = new Review(req.body.review);
          newListing.author = req.user._id;
          listings.review.push(newListing);

          await listings.save();
          await newListing.save();
          req.flash("success","New Review Created..!"); 
          res.redirect(`/listings/${listings._id}`);
};


module.exports.deleteReview = async (req,res)=>{
         let {id,reviewId} = req.params;
         await listing.findByIdAndUpdate(id,{$pull:{review : reviewId}});
         await Review.findByIdAndDelete(reviewId);
         req.flash("success","Review Deleted..!"); 
         res.redirect(`/listings/${id}`);

};