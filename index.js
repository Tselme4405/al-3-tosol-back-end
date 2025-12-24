const dotenv = require("dotenv");
dotenv.config(); // ✅ хамгийн дээр!

const express = require("express");
const cors = require("cors");
const multer = require("multer");

const getImageAnalysis = require("./image-analysis/index");
const ImageGenerator = require("./Router/index");

const getIngredientGenerator = require("./texto/index");
const storage = multer.memoryStorage();
const upload = multer({ storage });

const app = express();
const PORT = process.env.PORT || 999;

app.use(cors());
app.use(express.json());

app.post("/upload", upload.single("image"), getImageAnalysis);
app.use("/image", ImageGenerator);
app.post("/ingredient-generator", getIngredientGenerator);

app.listen(PORT, () =>
  console.log(`API listening on http://localhost:${PORT}`)
);
