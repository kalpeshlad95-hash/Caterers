const Caterer = require("../models/Caterer")
// GET all caterers
const getAllCaterers = async (req, res) => {
  try {
    const caterers = await Caterer.find();
    console.log("Fetched caterers:", caterers);
    res.status(200).json(caterers);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}
module.exports = {
  getAllCaterers
}