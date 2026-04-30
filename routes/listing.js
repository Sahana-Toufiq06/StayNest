const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedin,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const {storage} = require("../CloudConfig.js");
const upload = multer({ storage });


// index route
//create route 
router.route("/")
   .get( wrapAsync(listingController.index))
   .post(isLoggedin,upload.single('listing[image]'),validateListing, wrapAsync(listingController.createNewListings));


//new route
router.get("/new",isLoggedin,listingController.renderNewForm);

// search route
router.get("/search",listingController.searchListings);

//show route
//delete route
//update route
router.route("/:id")
     .get( wrapAsync(listingController.showListings))
     .put(isLoggedin,isOwner,upload.single('listing[image]'), validateListing,wrapAsync(listingController.updateListings))
     .delete(isLoggedin, wrapAsync(listingController.deleteListings));


// edit route
router.get("/:id/edit",isLoggedin, wrapAsync(listingController.editListings));

router.get("/filter/:amenity",listingController.filterListings);


module.exports = router;