require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "secretkey";
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/microgreensDB";

const User = require("./models/User");
const Cart = require("./models/Cart");

const paymentRoutes = require("./routes/payment");
const orderRoutes =
  require("./routes/orderRoutes");



// middleware
app.use(cors());
app.use(express.json());
app.use("/payment", paymentRoutes);
app.use(
  "/orders",
  orderRoutes
);

// test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// routes
const productRoutes = require("./routes/productRoutes");
app.use("/products", productRoutes);

// DB connect
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

  app.post("/signup", async (req, res) => {

    try {
  
      const {
        name,
        email,
        phone,
        password
      } = req.body;
  
      // check existing user
      const existingUser =
        await User.findOne({ email });
  
      if (existingUser) {
  
        return res.status(400).json({
          message: "User already exists"
        });
  
      }
  
      // hash password
      const hashedPassword =
        await bcrypt.hash(password, 10);
  
      // create user
      const newUser = new User({
  
        name,
        email,
        phone,
        password: hashedPassword,
  
      });
  
      // save user
      await newUser.save();
  
      res.status(201).json({
        message: "Signup successful"
      });
  
    } catch (error) {
  
      console.log(error);
  
      res.status(500).json({
        message: "Server error"
      });
  
    }
  
  });

  app.post("/login", async (req, res) => {

    try {
  
      const { email, password } = req.body;
  
      // check user
      const user = await User.findOne({ email });
  
      if (!user) {
  
        return res.status(400).json({
          message: "User not found"
        });
  
      }
  
      // compare password
      const isMatch = await bcrypt.compare(
        password,
        user.password
      );
  
      if (!isMatch) {
  
        return res.status(400).json({
          message: "Invalid password"
        });
  
      }
  
      // token
      const token = jwt.sign(
  
        { id: user._id },
  
        JWT_SECRET,
  
        { expiresIn: "1d" }
  
      );
  
      res.status(200).json({
  
        message: "Login successful",
  
        token,
  
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone
        }
  
      });
  
    } catch (error) {
  
      console.log(error);
  
      res.status(500).json({
        message: "Server error"
      });
  
    }
  
  });


  app.post("/cart/add", async (req, res) => {

    try {
  
      const {
        userId,
        productId,
        title,
        price,
        image,
        quantity
      } = req.body;
  
      // check already exists
      const existingItem = await Cart.findOne({
        userId,
        productId
      });
  
      if (existingItem) {
  
        existingItem.quantity += 1;
  
        await existingItem.save();
  
        return res.json({
          message: "Quantity updated"
        });
  
      }
  
      // create new cart item
      const newCart = new Cart({
  
        userId,
        productId,
        title,
        price,
        image,
        quantity: quantity || 1
  
      });
  
      await newCart.save();
  
      res.json({
        message: "Added to cart"
      });
  
    } catch (error) {
  
      console.log(error);
  
      res.status(500).json({
        message: "Server error"
      });
  
    }
  
  });


  


  // GET CART
app.get("/cart/:userId", async (req, res) => {

  try {

    const cartItems = await Cart.find({
      userId: req.params.userId
    });

    res.json(cartItems);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});


// UPDATE CART
app.put("/cart/update/:id", async (req, res) => {

  try {

    const { quantity } = req.body;

    await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity }
    );

    res.json({
      message: "Updated"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});


// DELETE CART ITEM
app.delete("/cart/delete/:id", async (req, res) => {

  try {

    await Cart.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});



// CLEAR ENTIRE CART
app.delete(
  "/cart/clear/:userId",
  async (req, res) => {

    try {

      await Cart.deleteMany({

        userId:
          req.params.userId,

      });

      res.json({
        message:
          "Cart cleared successfully",
      });

    } catch (error) {

      res.status(500).json({
        message:
          "Server error",
      });

    }

  }
);

//address update
app.put(
  "/users/address/:id",
  async (req, res) => {
    try {
      const updatedUser =
        await User.findByIdAndUpdate(
          req.params.id,
          {
            address: req.body,
          },
          { new: true }
        );

      res.json({
        message:
          "Address updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);
// GET USER
app.get("/users/:id", async (req, res) => {

  try {

    const user = await User.findById(
      req.params.id
    );

    res.json(user);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});
const adminRoutes =
  require("./routes/adminRoutes");

app.use("/admin", adminRoutes);

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

