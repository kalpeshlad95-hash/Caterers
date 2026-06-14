const express = require("express")
const cors = require("cors");
const {
  getAllCaterers
} = require("./controllers/catererController")
const app = express()
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://192.168.29.43:3000"
  ]
}))
const mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/catererDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err))
app.use(express.json())
app.get("/api/caterers", getAllCaterers)
app.listen(5000, () => {
  console.log("Server running on 5000");
})