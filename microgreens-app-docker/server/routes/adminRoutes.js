const express = require("express");

const router = express.Router();

const Admin =
require("../models/Admin");

const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");


// DASHBOARD STATS
router.get("/stats", async (req, res) => {

  try {

    // total orders
    const totalOrders =
      await Order.countDocuments();

    // total users
    const totalCustomers =
      await User.countDocuments();

    // total products
    const totalProducts =
      await Product.countDocuments();

    // revenue
    const orders = await Order.find();

    const totalRevenue =
      orders.reduce((acc, item) => {

        return acc + Number(item.amount || 0);

      }, 0);

    // latest orders
    const recentOrders =
      await Order.find()
        .sort({ createdAt: -1 })
        .limit(5);

    // latest users
    const recentUsers =
      await User.find()
        .sort({ createdAt: -1 })
        .limit(5);

    res.json({

      totalOrders,
      totalCustomers,
      totalProducts,
      totalRevenue,
      recentOrders,
      recentUsers,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

});


router.post("/login",
  async (req, res) => {
  
    try {
  
      const { email, password } =
        req.body;
  
      const admin =
        await Admin.findOne({ email });
  
      if (!admin) {
  
        return res.status(401).json({
          success: false,
          message: "Admin not found"
        });
  
      }
  
      if (admin.password !== password) {
  
        return res.status(401).json({
          success: false,
          message: "Wrong password"
        });
  
      }
  
      res.json({
        success: true,
        admin
      });
  
    }
  
    catch (error) {
  
      res.status(500).json({
        message: error.message
      });
  
    }
  
  });
  router.get("/create-admin",
    async (req, res) => {
    
      const admin =
        await Admin.create({
    
          email: "admin@gmail.com",
    
          password: "123456",
    
          name: "Princy"
    
        });
    
      res.json(admin);
    
    });

module.exports = router;