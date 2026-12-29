const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required:true,
        minLength: 4,
        maxLength:100
    },
    lastName:{
        type: String,
    },
    emailId:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim : true 
    },
    password:{
        type: Number,
        required: true
    },
    age:{
        typr:Number
    },
    gender:{
        type: String,
        validate(value) {
            if(!["male","female","other"].includes(value)){
                throw new Error("Gender is not valid");
            }
        }
    },
    photoUrl:{
        type: String
    },
    about:{
        type:String,
        default:"This is a default about the user"
    },
    skills:{
        type :[String]
    }
},
{
    timestamps: true
})

module.exports = mongoose.model("User",userSchema)