const { getAIResponse } = require("../services/aiService");

const handleChat = async (req, res) => {
  try {
    const { message, type } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await getAIResponse(message, type);

    res.json({
      success: true,
      reply: response,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = { handleChat };