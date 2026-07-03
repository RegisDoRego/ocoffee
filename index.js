import "dotenv/config";

import express from "express";
import router from "./app/router.js";

const app = express();
const PORT = process.env.PORT || 3010;

app.set("views", "./app/views");
app.set("view engine", "ejs");

app.use(express.static("./public"));

app.use(express.urlencoded({ extended: true }));

app.use(router);

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}...`);
});