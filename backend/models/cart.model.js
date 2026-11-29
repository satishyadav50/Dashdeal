const mongoose = require("mongoose")

const CartSchema = new mongoose.Schema({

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


    quantity: {
        type: Number,
        required: [true, "Quantity field is Mandatory"]
    },
    color: {
        type: String,
        required: [true, "Color field is Mandatory"]
    },
    size: {
        type: String,
        required: [true, "Size field is Mandatory"]

    },
    total: {
        type: Number,
        required: [true, "total field is Mandatory"]
    }


})

const Cart = mongoose.model("Cart", CartSchema)

module.exports = Cart