import express from "express";

const router = express.Router();

import mainController from "./controllers/main.controller.js";
import productController from "./controllers/product.controller.js";

router.get("/", mainController.homePage);
router.get("/catalog", mainController.catalog);

router.get("/products/:id", productController.productDetails);

export default router;

