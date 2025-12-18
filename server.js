import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔒 API KEY YAHAN DALO (safe on backend)
AIzaSyBcLHd8hw67sjvc5DC_0YhIS0glmSC47_U";

app.post("/ask", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-pro-latest:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    const answer =
      data.candidates?.[0]?.content?.parts
        ?.map(p => p.text || "")
        .join("\n") || "No response";

    res.json({ answer });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("Study Solver Backend is running ✅");
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
