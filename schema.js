const Joi = require("joi");

module.exports.listingSchema = Joi.object({
     listing : Joi.object({
          title: Joi.string().required(),
          description : Joi.string().required(),
          image : Joi.string().allow("",null),
          price : Joi.number().required(),
          location : Joi.string().required().min(0),
          country : Joi.string().required(),
          amenities: Joi.array().items(
                Joi.string().valid(
                 "Trending",
                  "Rooms",
                  "IconicCities",
                  "AmazingPool",
                  "Cabins",
                  "Beach",
                  "Luxury",
                  "Farms",
                  "Arctic",
                   "Domes",
                   "Breakfast"
                  )
                )
     }).required(),
});

module.exports.reviewSchema = Joi.object({
        review : Joi.object({
             ratings : Joi.number().required().min(1).max(5),
             comment : Joi.string().required(),
        }).required(),
});
