const express = require("express")
const {
  getAllCaterers,
  getCatererById,
  createCaterer
} = require("../controllers/catererController");
const router = express.Router();
router.get("/", getAllCaterers);
module.exports = router;