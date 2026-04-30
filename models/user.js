const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default; 

const userSchema = new mongoose.Schema({
       email:{
            type:String,
            required:true,
       }
}); 
// this plugin addes username, password hashed,hashing,salting automatically without manually writing code 
userSchema.plugin(passportLocalMongoose);

module.exports =  mongoose.model("User", userSchema);
