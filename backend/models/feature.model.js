const mongoose = require("mongoose")
const FeatureSchema = new mongoose.Schema({
   name: {
    type: String,
    required: [true, "Feature Name is Mandatory"],
    unique: true
},

shortDescription: {
    type: String,
    required: [true, "shortDescription is mandatory"],
    unique: true
},

icon:{
    type: String,
    required:[true, "Feature icon is mandatory"]

},
    status:{
        type:Boolean,
        default:true
    }
})

const Feature= new mongoose.model("Feature",FeatureSchema)
module.exports = Feature