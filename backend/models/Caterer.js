const mongoose = require("mongoose");

const catererSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    pricePerPlate: { type: Number, required: true },
    cuisines: { type: [String], default: [] },
    rating: { type: Number, required: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("caterers", catererSchema);