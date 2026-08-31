const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        orderId: {
            type: String,
            required: true,
            unique: true
        },

        customerName: {
            type: String,
            required: true
        },

        customerPhone: {
            type: String,
            required: true
        },

        customerEmail: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        },

        city: {
            type: String,
            required: true
        },

        pinCode: {
            type: String,
            required: true
        },

        paymentMethod: {
            type: String,
            required: true
        },

        products: [
            {
                name: String,
                price: Number,
                quantity: Number,
                image: String
            }
        ],

        totalAmount: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Order", orderSchema);