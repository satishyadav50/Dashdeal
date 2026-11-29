const mongoose = require("mongoose")

const ProductSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "Product Name is Mandatory"]
    },

    maincategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Maincategory",
        required: [true, "Maincategory id is Mandatory"]
    },

    subcategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subcategory",
        required: [true, "Subcategory id is Mandatory"]
    },

    brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Brand",
        required: [true, "Brand id is Mandatory"]
    },

    color: {
        type: [String],
        required: [true, "Product color is required"],
        validate: {
            validator: function (v) {
                return v && v.length > 0
            },
            message: "Please provide at least one Product color"
        }
    },

    size: {
        type: [String],
        required: [true, "Product size is required"],
        validate: {
            validator: function (v) {
                return v && v.length > 0
            },
            message: "Please provide at least one Product size"
        }
    },
    basePrice:{
        type:Number,
        required: [true, "Product Base Price is Mandatory"]
    },
    discount:{
        type:Number,
        required: [true, "Discount on Product is Mandatory"]
    },
    finalPrice:{
        type:Number,
        required: [true, "Product final Price is Mandatory"]
    },
    stock:{
        type:String,
        default:"1"
    },

    stockQuantity: {
        type: String,
        required: [true, "Product Stock Quantity is Mandatory"]
    },

    // description: {
    //     type: String,
    //     default: ""
    // },

    pic: {
        type: [String],
        required: [true, "Product picture is required"],
        validate: {
            validator: function (v) {
                return v && v.length > 0
            },
            message: "Please provide at least one Product picture"
        }
    },

    status: {
        type: Boolean,
        default: true
    }

})

const Product = mongoose.model("Product", ProductSchema)

module.exports = Product