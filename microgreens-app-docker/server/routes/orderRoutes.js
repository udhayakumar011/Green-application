const express = require("express");

const router = express.Router();

const Order = require("../models/Order");

router.post("/", async (req, res) => {

    try {
  
      const order = new Order(
        req.body
      );
  
      await order.save();
  
      res.status(201).json(order);
  
    } catch (error) {
  
      console.log(error);
  
      res.status(500).json({
        message: error.message,
      });
  
    }
  
  });

  router.get("/:userId", async (req, res) => {

    try {
  
      const orders =
        await Order.find({
  
          userId:
            req.params.userId,
  
        });
  
      res.json(orders);
  
    } catch (error) {
  
      console.log(error);
  
      res.status(500).json({
        message: error.message,
      });
  
    }
  
  });


  module.exports = router;