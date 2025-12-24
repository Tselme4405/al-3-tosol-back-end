const client = require("../huggingface-inference");
const getImageAnalysis = async (req, res) => {
  //   console.log("file info", {
  //     originalname: req.file.originalname,
  //     minetype: req.file.minetype,
  //     size: req.file.size,
  //   });

  try {
    const base64Image = req.file.buffer.toString("base64");

    const chatCompletion = await client.chatCompletion({
      model: "zai-org/GLM-4.6V-Flash:novita",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Describe this image in one sentence.",
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${req.file.minetype};base64,${base64Image}`,
              },
            },
          ],
        },
      ],
    });

    console.log(chatCompletion);
    console.log(chatCompletion.choices[0].message);
    res.json(chatCompletion.choices[0].message);
  } catch (err) {
    console.log(err);
  }
};
module.exports = getImageAnalysis;
