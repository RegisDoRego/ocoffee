import express from "express";

const router = express.Router();

import mainController from "./controllers/main.controller.js";
import productController from "./controllers/product.controller.js";
import boutiqueController from "./controllers/boutique.controller.js";

router.get("/", mainController.homePage);
router.get("/catalog", mainController.catalog);
router.get("/catalog/:search", mainController.selecta)
router.get("/products/:id", productController.productDetails);
router.get("/boutique", boutiqueController.shopping);
router.get("/admin", adminController.addCoffee)


export default router;

