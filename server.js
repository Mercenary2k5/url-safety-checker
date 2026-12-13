import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve frontend

// API Route
app.post("/check-url", (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.json({ safe: false, message: "No URL provided" });
    }

    // Simple demo logic (you can improve later)
    if (url.includes("https")) {
        res.json({ safe: true, message: "URL looks safe ✅" });
    } else {
        res.json({ safe: false, message: "URL might be unsafe ⚠" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
