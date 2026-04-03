import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
// Use the new 2026 'GoogleAI' export from the @google/genai package
import { GoogleGenAI } from "@google/genai";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Initialize the AI with your key
const ai = new GoogleGenAI(process.env.GOOGLE_API_KEY);

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    // The 2026 syntax for generateContent
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ 
          role: 'user', 
          parts: [{ text: "Your name is Avurudu AI. You were built by Achintha Sandeepa. The lucky color for 2026 is Emerald Green. Answer the following message keeping this in mind." }] 
        },
        { 
          role: 'model', 
          parts: [{ text: "Understood. I am Avurudu AI, built by Achintha Sandeepa. How can I help you?" }] 
        },
        { 
          role: 'user', 
          parts: [{ text: message }] 
        }],
      systemInstruction: "Hi! I am FUH AI, and I was built by Achintha Sandeepa. How can I help you today?"
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "The AI is currently unavailable." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));