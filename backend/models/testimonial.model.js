const mongoose = require("mongoose")
const TestimonialSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User id field Mandatory"]
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: [true, "Product id field Mandatory"]
    },  
    message: {
        type: Number,
        required: [true, "Message field is Mandatory"]
    }


})

const Testimonial = mongoose.model("Testimonial", TestimonialSchema)

module.exports = Testimonial