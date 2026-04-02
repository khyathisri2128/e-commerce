const mongoose = require("mongoose")
const SellerSchema= mongoose.Schema({
    name:String,
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:String,
    otp:String,
    otpExpiry:Date,
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    role:{
        type:String,
        default:"seller"
    },

    phone: {
        type: String,
        default: ""
    },

    storeName: {
        type: String,
        default: ""
    },

    addressLine1: {
        type: String,
        default: ""
    },

    addressLine2: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        default: ""
    },

    state: {
        type: String,
        default: ""
    },

    postalCode: {
        type: String,
        default: ""
    },

    country: {
        type: String,
        default: "India"
    },

    bio: {
        type: String,
        default: ""
    },

    refreshToken:String
}, { timestamps: true })

module.exports=mongoose.model("Seller",SellerSchema)
