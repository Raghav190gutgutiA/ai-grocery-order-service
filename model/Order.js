const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  productId: String,
  name: String,
  price: Number,
  image: String,
  quantity: Number
});

const orderSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  items: [orderItemSchema],
  totalAmount: Number,
  status: {
    type: String,
    enum: ["PLACED", "PAID", "CANCELLED"],
    default: "PLACED"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);