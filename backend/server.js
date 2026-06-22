const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});
app.get("/", (req, res) => {
  res.send("Backend Working");
});
app.post("/analyze", async (req, res) => {
  try {
    const { symptom } = req.body;

    const prompt = `
Analyze these symptoms:

${symptom}

Provide:
1. Possible Condition
2. Risk Level
3. Recommendation
`;

    const result =
      await model.generateContent(prompt);

    res.json({
      response: result.response.text(),
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Server Error",
    });
  }
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});