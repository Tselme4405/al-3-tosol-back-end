const client = require("../huggingface-inference");
const getIngredientGenerator = async (req, res) => {
  try {
    const { description } = req.body;

    const chatCompletion = await client.chatCompletion({
      model: "openai/gpt-oss-20b",
      provider: "groq",
      messages: [
        {
          role: "system",
          content:
            "You are a culinary expert. List only the ingredients for the food described by the user.",
        },
        {
          role: "user",
          content: `List the ingredients for: ${description}`,
        },
      ],
      max_tokens: 500,
    });
    const result = chatCompletion.choices[0].message.content;
    res.status(200).json({ result });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Failed to recognize ingredients" });
  }
};

module.exports = getIngredientGenerator;
