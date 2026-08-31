const express = require("express");
const cors = require("cors");
require("dotenv").config();

const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const mongoose = require("mongoose");
const Order = require("./models/Order");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI, {
    family: 4
  })
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
  });
// Test Route
app.get("/", (req, res) => {
    res.json({
        message: "V.Mart Backend is Running Successfully!"
    });
});

// Place Order
app.post("/api/orders", async (req, res) => {
    try {

        const {
            customerName,
            customerPhone,
            customerEmail,
            address,
            city,
            pinCode,
            paymentMethod,
            products,
            totalAmount
        } = req.body;

        const orderId = "VM" + Date.now();

        const newOrder = new Order({
            orderId,
            customerName,
            customerPhone,
            customerEmail,
            address,
            city,
            pinCode,
            paymentMethod,
            products,
            totalAmount
        });

        const savedOrder = await newOrder.save();

        res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order: savedOrder
        });

    } catch (error) {

        console.error("Order Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to place order",
            error: error.message
        });
    }
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`V.Mart Backend running on http://localhost:${PORT}`);
});