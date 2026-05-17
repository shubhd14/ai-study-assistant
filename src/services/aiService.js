const axios = require("axios");

const DEMO_MODE = true; // 🔥 demo ke time true rakhna, baad me false

const getPromptByType = (message, type) => {
  switch (type) {
    case "notes":
      return `Create short and structured notes in bullet points:\n${message}`;
    case "quiz":
      return `Generate 5 MCQs with answers:\n${message}`;
    case "eli5":
      return `Explain like I am 5 years old:\n${message}`;
    default:
      return `Explain in simple terms with examples:\n${message}`;
  }
};

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const callModel = async (model, apiKey, prompt) => {
  return axios.post(
    `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`,
    {
      contents: [{ parts: [{ text: prompt }] }],
    }
  );
};

const getAIResponse = async (message, type = "chat") => {

  // 🔥 DEMO MODE (no API call)
  if (DEMO_MODE) {
    return `
### 📚 Topic: ${message}

#### 🔹 Key Points:
- ${message} is an important concept  
- It is widely used in real-world applications  
- Understanding basics helps in exams  

#### 🔹 Simple Explanation:
${message} can be understood as a system or concept that helps solve problems efficiently.

#### 🔹 Example:
Think of it like a tool that simplifies complex tasks.

---
✅ Instant response (Demo Mode)
`;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const prompt = getPromptByType(message, type);

  let retries = 2;

  // 🔥 Try primary model
  while (retries > 0) {
    try {
      const res = await callModel("gemini-2.5-flash", apiKey, prompt);
      return res.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    } catch (error) {
      const code = error.response?.data?.error?.code;

      if (code === 503 && retries > 1) {
        console.log("Retrying...");
        await delay(2000);
        retries--;
      } else {
        console.log("Switching to fallback model...");
        break;
      }
    }
  }

  // 🔥 Try fallback model
  try {
    const res = await callModel("gemini-2.0-flash", apiKey, prompt);
    return res.data?.candidates?.[0]?.content?.parts?.[0]?.text;

  } catch (error) {
    console.log("All models failed, using static fallback...");

    return `
### ⚠️ AI Server Busy

We are experiencing high demand right now.

#### Meanwhile, here's a quick explanation:

**${message}**

- This topic is important in studies  
- It involves core concepts you should understand  
- Try again after a few seconds for full AI response  

🙏 Thank you for your patience!
`;
  }
};

module.exports = { getAIResponse };