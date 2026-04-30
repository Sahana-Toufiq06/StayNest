const listings = require("./models/listings");
const review = require("./models/review");
const {listingSchema,reviewSchema} = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");

// middleware for login
module.exports.isLoggedin =(req,res,next)=>{
       if(!req.isAuthenticated()){
            req.session.redirectUrl = req.originalUrl;
            req.flash("error","You must be logged in");
            return res.redirect("/login");
       }
       next();
};
// check the sessions 
module.exports.saveRedirectUrl =(req,res,next)=>{
       if(req.session.redirectUrl){
             res.locals.redirectUrl = req.session.redirectUrl;
       }
       next();
};
// middleware to validate listing -joi 
module.exports.validateListing = (req,res,next)=>{
       let {error} = listingSchema.validate(req.body);
       if(error){
             let errMsg = error.details.map((el) => el.message).join(",");
             throw new ExpressError(400,errMsg);
       }else{
            next();
       }
};
// middleware to validate review - Joi
module.exports.validateReview = (req,res,next)=>{
       let {error} = reviewSchema.validate(req.body);
       if(error){
             let errMsg = error.details.map((el) => el.message).join(",");
             throw new ExpressError(400,errMsg);
       }else{
            next();
       }
}
// authorization purpose for edit and delete listing
module.exports.isOwner = async(req,res,next)=>{
        let {id} = req.params;
        let Listing = await listings.findById(id);
        if(!Listing.owner.equals(res.locals.currUser._id)){
              req.flash("error","You are not Owner of this listing");
              return res.redirect(`/listings/${id}`);
        }
        next();
};
// authorization for delete reviews 
module.exports.isReviewAuthor = async(req,res,next)=>{
        let {id,reviewId} = req.params;
        let Review = await review.findById(reviewId);
        if(!Review.author.equals(res.locals.currUser._id)){
              req.flash("error","You are not author of this review");
              return res.redirect(`/listings/${id}`);
        }
        next();
};