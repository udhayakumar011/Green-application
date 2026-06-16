const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  phone: {
    type: String,
  },

  password: {
    type: String,
    required: true,
  },
  // ADDRESS
  address: {
    street: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    zip: {
      type: String,
      default: "",
    },
  },
  

}, {
  timestamps: true,
});

module.exports = mongoose.model(
  "User",
  userSchema
);

