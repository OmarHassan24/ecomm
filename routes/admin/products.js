const express = require("express");
const multer = require("multer");

const { handelErrors, requireAuth } = require("./middlewares");
const productRepository = require("../../repositories/Product");
const productNewTemplate = require("../../views/admin/product/new");
const productEditTemplate = require("../../views/admin/product/edit");
const productIndex = require("../../views/admin/product/index");
const { requireTitle, requirePrice } = require("./validation");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/admin/products", requireAuth, async (req, res) => {
  const products = await productRepository.getAll();
  res.send(productIndex({ products }));
});

router.get("/admin/product/new", requireAuth, (req, res) => {
  res.send(productNewTemplate({}));
});

router.post(
  "/admin/product/new",
  requireAuth,
  upload.single("image"),
  [requireTitle, requirePrice],
  handelErrors(productNewTemplate),
  async (req, res) => {
    const image = req.file.buffer.toString("base64");
    const { title, price } = req.body;

    await productRepository.create({ title, price, image });

    res.redirect("/admin/products");
  }
);

router.get("/admin/product/:id/edit", requireAuth, async (req, res) => {
  const product = await productRepository.getOne(req.params.id);
  if (!product) {
    return res.send("Product not found ");
  }

  res.send(productEditTemplate({ product }));
});

router.post(
  "/admin/product/:id/edit",
  requireAuth,
  upload.single("image"),
  [requireTitle, requirePrice],
  handelErrors(productEditTemplate,async (req)=>{
    const product=await productRepository.getOne(req.params.id);
    return {product};
  }),
  async (req, res) => {
    const changes = req.body;
    if (req.file) {
      changes.image = req.file.buffer.toString("base64");
    }
    try {
      await productRepository.update(req.params.id, changes);
    } catch (error) {
      return res.send("Product not found");
    }
    res.redirect("/admin/products");
  }
);

router.post('/admin/product/:id/delet',async (req,res)=>{
  await productRepository.delete(req.params.id);
  res.redirect('/admin/products');
})
module.exports = router;
