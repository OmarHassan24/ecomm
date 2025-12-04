const express = require("express");
const productsTemplate = require("../views/products/index");
const productsRepositorie = require("../repositories/Product");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await productsRepositorie.getAll();
  res.send(productsTemplate({ products }));
});
module.exports = router;
