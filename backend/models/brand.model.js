const mongoose = require("mongoose")
const BrandSchema = new mongoose.Schema({
   name: {
    type: String,
    required: [true, "Brand Name is Mandatory"],
    unique: true
},

pic: {
    type: String,
    required: [true, "Brand pic is Brand"],
    unique: true
},
    status:{
        type:Boolean,
        default:true
    }
})

const Brand= new mongoose.model("Brand",BrandSchema)
module.exports = Brand