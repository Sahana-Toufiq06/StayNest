const express = require('express');
// mergeParams : true is used to say express take the parent route (listings) along with child route(reviews)
const routes = express.Router({mergeParams : true});
const Review = require("../models/review.js");
const listing = require("../models/listings.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview,isLoggedin,isReviewAuthor} = require("../middleware.js");


const reviewController = require("../controllers/reviews.js");


// Review route which is connected to listings in one-to-many relations 

// create review route 
routes.post("/" ,isLoggedin, validateReview , wrapAsync(reviewController.createReview));

// delete review route
routes.delete("/:reviewId",isLoggedin,isReviewAuthor,reviewController.deleteReview);

module.exports = routes;