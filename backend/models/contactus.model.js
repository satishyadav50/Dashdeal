const mongoose = require("mongoose")
const ContactUsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name field is Mandatory"],

    },

    email: {
        type: String,
        required: [true, "Email field is Mandatory"],

    },
    phone: {
        type: String,
        required: [true, "Phone Number field is Mandatory"],
    },
    subject: {
        type: String,
        required: [true, "subject field is Mandatory"],

    },
    message: {
        type: String,
        required: [true, "Message field is Mandatory"],
    },
    status: {
        type: Boolean,
        default: true
    }
} , { timestamps: true })

const ContactUs = new mongoose.model("ContactUs", ContactUsSchema)
module.exports = ContactUs