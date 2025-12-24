require("dotenv").config(); // ✅ энд бас ачаалчих (safety)

const { InferenceClient } = require("@huggingface/inference");

if (!process.env.HF_TOKEN) {
  console.warn("⚠️ HF_TOKEN is missing in env");
}

const client = new InferenceClient(process.env.HF_TOKEN);
module.exports = client;
