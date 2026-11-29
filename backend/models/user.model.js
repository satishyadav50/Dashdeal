const mongoose = require("mongoose")
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "User Name is Mandatory"],

    },
    username: {
        type: String,
        required: [true, "UserName is Mandatory"],
        unique: true

    },
    email: {
        type: String,
        required: [true, "Email Address is Mandatory"],
        unique: true

    },
    phone: {
        type: String,
        required: [true, "Phone Number is Mandatory"],

    },
    password: {
        type: String,
        required: [true, "Password field is Mandatory"],

    },

    role: {
        type: String,
        default: "Buyer"

    },
    passwordResetOptions:{
    type: Object,
    default: {}
},
    address:{
    type: Array,
    default: []
},
    status: {
    type: Boolean,
    default: true
}
})

const User = new mongoose.model("User", UserSchema)
module.exports = User