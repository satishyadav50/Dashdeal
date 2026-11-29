const mongoose = require("mongoose")
const { validate } = require("./cart.model")



const CheckoutSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User id field Mandatory"]
    },
    deliveryAddress: {
        type: Object,
        required: [true, "Delivery Address Field is Mandatory"]
    },

    orderStatus: {
        type: String,
        default: "Order has been Placed"
    },
    paymentMode: {
        type: String,
        default: "COD"
    },
    paymentStatus: {
        type: String,
        default: "Pending"
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        // required: [true, "Product id field Mandatory"]
    },


    subtotal: {
        type: Number,
        required: [true, "Subtotal Amount is Mandatory"]
    },
    shipping: {
        type: Number,
        required: [true, "Shipping  Amount field  is Mandatory"]
    },

    total: {
        type: Number,
        required: [true, "total Amount field is Mandatory"]
    },
    rppid: {
        type: String,
        default: ""
    },

    total: {
        type: Number,
        required: [true, "total field is Mandatory"]
    },
    products: {
        type: [{
            product:{
                 type: mongoose.Schema.Types.ObjectId,
                 ref:"Product"
            },
            color:{
                type: String,
                required:[true, "Product Color is Required"]
            },
             size:{
                type: String,
                required:[true, "Product Size is Required"]
            },
              quantity:{
                type: Number,
                required:[true, "Product quantity is Required"]
            },
            total:{
                type:Number,
                required:[true, "Product Total is Required"]
            }
            
    }],
        required: [true, "carts Product is Required"],
           validate: {
            validator: function (v) {
                return v && v.length > 0
            },
            message: "Please provide at least one Product card"
        }

    }


}, { timestamps: true })

const Checkout = mongoose.model("Checkout", CheckoutSchema)

module.exports = Checkout