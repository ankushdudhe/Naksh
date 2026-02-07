const express = require("express");
const validateCart = require("../middleware/validateCart");

const router = express.Router();
let cart = [];

router.post("/", validateCart, (req, res) => {
  const { productId, quantity } = req.body;
  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  res.status(201).json({ message: "Added to cart", cart });
});

module.exports = router;
