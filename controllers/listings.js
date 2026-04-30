const listing = require("../models/listings.js");
const ExpressError = require("../utils/ExpressError.js");


async function geocodeLocation(place) {

    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}`;

    const response = await fetch(url,{
        headers: {
            "User-Agent": "StayNest-App"
        }
    });
    const data = await response.json();

    if(data.length === 0){
        return null;
    }

    return {
        lat: data[0].lat,
        lon: data[0].lon
    };
};

module.exports.index = async (req,res)=>{
     const allListings = await listing.find({});
     res.render("listings/index.ejs",{allListings,activeFilter:null});
};

module.exports.renderNewForm = (req,res)=>{
      res.render("listings/new.ejs");
};

module.exports.showListings = async (req,res)=>{    
       let {id} = req.params;
       const listings = await listing.findById(id).populate({path:"review", populate:{path:"author"},}).populate("owner");
       if(!listings){
             req.flash("error","Listing you requested does not exist");
             return res.redirect("/listings");  
       }
       res.render("listings/show.ejs",{listings});
};

module.exports.createNewListings = async (req,res)=>{
      let url = req.file.path;
      let filename = req.file.filename;
      const newListing = new listing(req.body.listing );
      newListing.owner = req.user._id;
      newListing.image ={url,filename}; 
      let place = req.body.listing.location + "," + req.body.listing.country;
      let coords = await geocodeLocation(place);
      if(coords){
        newListing.geometry = {
        type: "Point",
        coordinates: [coords.lon , coords.lat]
       };
      } 
      console.log(newListing);
      await newListing.save();
      req.flash("success","New Listing Created..!"); 
      res.redirect("/listings");
};

module.exports.editListings = async(req,res)=>{
      let {id} = req.params;
      const listings = await listing.findById(id);
      if(!listings){
             req.flash("error","Listing you requested does not exist");
             return res.redirect("/listings");  
       }
       let originalImageUrl = listings.image.url;
       originalImageUrl=originalImageUrl.replace("/upload","/upload/h_300,w_250");
      res.render("listings/edit.ejs",{listings,originalImageUrl});
};

module.exports.updateListings = async(req,res)=>{
      if(!req.body){  
             throw new ExpressError(400,"send a valid data for listing");
      }
      let {id} = req.params;
      let Listing = await listing.findByIdAndUpdate(id,req.body.listing,{returnDocument:"after"});
      if(typeof req.file !== "undefined"){
      let url = req.file.path;
      let filename = req.file.filename;
      Listing.image = {url,filename}; 
      await Listing.save();
      } 
      req.flash("success","Listing Updated..!"); 
      res.redirect(`/listings/${id}`);
};

module.exports.deleteListings = async(req,res)=>{
        let{id}=req.params;
        let deletedList = await listing.findByIdAndDelete(id);
        console.log(deletedList);
        req.flash("success","Listing Deleted..!"); 
        res.redirect(`/listings`);
};


module.exports.filterListings = async(req,res)=>{
     let {amenity} = req.params;
     const allListings = await listing.find({
         amenities : amenity,
         noResults:false
     });
     res.render("listings/index" , {allListings,activeFilter : amenity});
};

module.exports.searchListings = async (req, res) => {

    let { location, price } = req.query;

    let query = {};

    // Location filter
    if (location && location.trim() !== "") {
        query.$or = [
            { location: { $regex: location, $options: "i" } },
            { country: { $regex: location, $options: "i" } }
        ];
    }

    // Price filter
    if (price && price !== "") {
        query.price = { $lte: parseInt(price) };
    }

    let filteredListings = await listing.find(query);

    // 🔥 KEY LOGIC
    if (filteredListings.length === 0) {
        // No results → show all listings
        const allListings = await listing.find({});
        return res.render("listings/index.ejs", {
            allListings,
            activeFilter:null,
            noResults: true
        });
    }

    // Results found → show filtered
    res.render("listings/index.ejs", {
        allListings: filteredListings,
        activeFilter:null,
        noResults: false
    });
};