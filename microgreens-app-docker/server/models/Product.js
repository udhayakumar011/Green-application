const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: String,
  title: String,
  price: Number,
  desc: String,
  image: String,
});

module.exports = mongoose.model("Product", productSchema);