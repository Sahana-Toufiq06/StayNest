if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}
 

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const listingRoute = require("./routes/listing.js");
const reviewRoute = require("./routes/review.js");
const userRoute = require("./routes/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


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

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


app.use(session({
      secret:"MySecretKeyCode",
      resave:false,
      saveUninitialized:true,
      // to create a custom cookie that is to remove cookies we use 
      cookie:{
           //7 days , 24 hours , 60 mins , 60 secs , 1 mili sec - can have your own time   
            expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
            maxAge :  7 * 24 * 60 * 60 * 1000,
            httpOnly:true,
      }
}));

app.get("/",(req,res)=>{
   req.session.name = "sahana";
   console.log(req.session);
   res.send("home");
});

app.use(flash());

// middlewares for flash msg 
app.use((req,res,next)=>{
     res.locals.success = req.flash("success");
     res.locals.error = req.flash("error");
     next();
});


// passport 
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//for checking currUser for login and logout  
app.use((req,res,next)=>{
      res.locals.currUser = req.user;
      next();
})

// Express Router
app.use("/listings", listingRoute);
app.use("/listings/:id/review", reviewRoute);
app.use("/",userRoute);


// to print pagenot found for wrong path we use this one because * , /* is not working 
app.use((req,res,next)=>{
       next(new ExpressError(404,"Page not Found"));
});

// Error handling
app.use((err,req,res,next)=>{
   let {statusCode=500 , message="something went wrong"} = err;
   res.status(statusCode).render("error.ejs" , {message});
});

app.listen(port,()=>{
      console.log(`port is listening to :${port}`);
}); 
