const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    video: {
      type: String,
      required: true
    },
    description: {
      type: String,
      trim: true,
    },
    foodPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "foodpartner"
    }
  },
  { timestamps: true }
);

const FoodModel = mongoose.model('Food', foodSchema);

module.exports = FoodModel;
