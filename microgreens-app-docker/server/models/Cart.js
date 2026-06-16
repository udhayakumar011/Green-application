// models/Cart.js

const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true
  },

  productId: {
    type: String,
    required: true
  },

  title: String,

  price: String,

  image: String,

  quantity: {
    type: Number,
    default: 1
  }

});

module.exports = mongoose.model("Cart", cartSchema);