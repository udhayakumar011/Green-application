const mongoose = require("mongoose");

const orderSchema =
  new mongoose.Schema({

    userId: {
      type: String,
    },

    orderId: {
      type: String,
    },

    amount: {
      type: String,
    },

    status: {
      type: String,
    },

    paymentMethod: {
      type: String,
    },

    items: {
      type: Array,
    },

    date: {
      type: String,
    },

  },
  {
    timestamps: true
  });

module.exports =
  mongoose.model(
    "Order",
    orderSchema
  );