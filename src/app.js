require("dotenv").config({ path: "./.env" });
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


//app.get("/", (req, res) => {
 // res.send("AI Study Assistant API is running 🚀");
//});
const chatRoutes = require("./routes/chatRoutes");

app.use("/api", chatRoutes);
console.log("HF KEY:", process.env.Gemini_API_Key);const PORT = 5000;

//frontend
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});