import express from "express";
import multer from "multer";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { timeout: 60000 } // Increase timeout to 60 seconds
});

app.post("/analyze", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const base64Image = req.file.buffer.toString("base64");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // ✅ your requirement
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are an agriculture expert.

Analyze this crop image and return JSON with the following string fields:
- crop (Crop Name)
- disease (Disease Name)
- symptoms (Detailed symptoms)
- treatment (Suggested treatment)
- prevention (How to prevent it)`,
            },
            {
              inlineData: {
                mimeType: req.file.mimetype,
                data: base64Image,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      }
    });
        console.log(JSON.stringify(response, null, 2));
    
    // In @google/genai, we can typically use response.text
    const text = response.text || response?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    
    let resultData;
    try {
      resultData = JSON.parse(text);
    } catch (e) {
      console.error("Failed to parse AI response as JSON:", text);
      resultData = {
        crop: "Unknown",
        disease: "Error parsing result",
        symptoms: text,
        treatment: "",
        prevention: ""
      };
    }

    res.json({ result: resultData });

  } catch (error) {
    console.error("ERROR:", error);
    if (error.code === 'UND_ERR_CONNECT_TIMEOUT' || error.message.includes('timeout')) {
      return res.status(504).json({ error: "The AI took too long to analyze the image. Please try again with a smaller image or check your internet connection." });
    }
    res.status(500).json({ error: "Gemini API failed" });
  }
});

app.listen(5000, () => console.log("Backend running on port 5000"));