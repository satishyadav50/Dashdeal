const mongoose = require("mongoose")

const WishlistSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User id field Mandatory"]
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: [true, "Product id field Mandatory"]
    }


})

const Wishlist = mongoose.model("Wishlist", WishlistSchema)

module.exports = Wishlist