import express from "express";

const router = express.Router();

import mainController from "./controllers/main.controller.js";

router.get("/", mainController.homePage);
router.get("/catalog", mainController.catalog)

export default router;