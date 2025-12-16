const express = require("express");
const router = express.Router();
const Order = require("../models/order.model");
const Product = require("../models/product.model");

// CREATE ORDER (Customer)
router.post("/", async (req, res) => {
  try {
    const { customerId, products, totalAmount } = req.body;

    const newOrder = await Order.create({
      customerId,
      products,
      totalAmount,
      status: "pending",
    });

    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL ORDERS for a Seller
router.get("/seller/:sellerId", async (req, res) => {
  try {
    const orders = await Order.find({ "products.sellerId": req.params.sellerId })
      .populate("customerId", "name email")
      .populate("products.productId", "name price");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE ORDER STATUS (Seller)
router.put("/:orderId/status", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );

    if (!updatedOrder)
      return res.status(404).json({ message: "Order not found" });

    res.json({
      message: "Order status updated successfully",
      updatedOrder,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
