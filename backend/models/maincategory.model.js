const mongoose = require("mongoose")
const MaincategorySchema = new mongoose.Schema({
   name: {
    type: String,
    required: [true, "Maincategory Name is Mandatory"],
    unique: true
},

pic: {
    type: String,
    required: [true, "Maincategory pic is Mandatory"],
    unique: true
},
    status:{
        type:Boolean,
        default:true
    }
})

const Maincategory= new mongoose.model("Maincategory",MaincategorySchema)
module.exports = Maincategory