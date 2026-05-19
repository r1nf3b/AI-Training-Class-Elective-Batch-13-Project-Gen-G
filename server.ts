import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization for Gemini
let aiInstance: GoogleGenAI | null = null;
function getAI() {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in environment variables.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

/**
 * Forecasting API: Memperkirakan kebutuhan obat bulanan berdasarkan histori mutasi.
 * Mengikuti prinsip PMK tentang rantai pasok obat.
 */
app.post("/api/forecast", async (req, res) => {
  const { history, medicineName } = req.body;

  try {
    const ai = getAI();
    const response = await ai.models.generateContent({ 
      model: "gemini-3-flash-preview",
      contents: `Analisa data penggunaan obat ${medicineName} berikut dan berikan rekomendasi pengadaan untuk 3 bulan kedepan sesuai prinsip Good Procurement Pharmaceutical. 
      Data histori penggunaan bulanan: ${JSON.stringify(history)}.
      Berikan jawaban dalam JSON dengan format: { "recommendation": "beli X unit", "reasoning": "penjelasan singkat", "risk": "analisis resiko stok" }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            risk: { type: Type.STRING }
          },
          required: ["recommendation", "reasoning", "risk"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error) {
    console.error("Forecasting Error:", error);
    res.status(500).json({ error: "Gagal melakukan peramalan stok." });
  }
});

// Serve frontend
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Pharma-Q running on http://localhost:${PORT}`);
  });
}

startServer();
