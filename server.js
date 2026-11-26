const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4100;

// Sabhi origins allow karein taaki Vercel URL par audio/assets block na hon
app.use(cors({
  origin: "*",
  methods: ["GET", "HEAD"]
}));

// Poore root folder (media, assets, etc.) ko static banayein
app.use(express.static(__dirname));
app.use("/media", express.static(path.join(__dirname, "media")));
app.use("/assets", express.static(path.join(__dirname, "assets")));

// Homepage par index.html dikhane ke liye (Isse Cannot GET / fix hoga)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Preeti Song backend is running" });
});

// Local testing ke liye
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Backend running at http://127.0.0.1:${PORT}`);
  });
}

// Vercel ke liye zaroori export
module.exports = app;
