const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


// category filter
router.get("/category/:categoryName", async (req, res) => {
  try {

    const categoryName = req.params.categoryName;

    const products = await Product.find({
      category: categoryName
    });

    res.json(products);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      error: "Server error"
    });

  }
});
// ✅ GET PRODUCTS WITH PAGINATION (Load More)
router.get("/", async (req, res) => {
  try {
    const limit = 6;
    const cursor = req.query.cursor;
    const mongoose = require("mongoose");

    let query = {};

    if (cursor) {
      query._id = { $gt: new mongoose.Types.ObjectId(cursor) };
    }

    // 🔥 fetch one extra item
    const products = await Product.find(query)
      .sort({ _id: 1 })
      .limit(limit + 1);

    let hasMore = false;

    if (products.length > limit) {
      hasMore = true;
      products.pop(); // remove extra item
    }

    const nextCursor =
      products.length > 0
        ? products[products.length - 1]._id
        : null;

    res.json({
      products,
      nextCursor,
      hasMore
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});
// ✅ GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {

  try {

    const product = await Product.findById(
      req.params.id
    );

    res.json(product);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

});


module.exports = router;