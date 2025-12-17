const express = require("express");
const {  getProductData,addProductData, editProductQuantity } = require("../controllers/productController");
const router = express.Router();



router.post("/add", addProductData);
router.get("/get_data", getProductData);
router.patch("/update/:id", editProductQuantity);


module.exports = router;