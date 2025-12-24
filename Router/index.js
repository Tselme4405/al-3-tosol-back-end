const express = require("express");
const client = require("../huggingface-inference");

const ImageGenerator = express.Router();

ImageGenerator.post("/", async (req, res) => {
  try {
    const { prompt, model } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "prompt шаардлагатай" });
    }

    const imgBlob = await client.textToImage({
      model: model || "black-forest-labs/FLUX.1-schnell",
      inputs: prompt,
    });

    const arrayBuffer = await imgBlob.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    return res.json({ image: `data:image/png;base64,${base64}` });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || "Server error" });
  }
});

module.exports = ImageGenerator;
