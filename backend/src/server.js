// Menjalankan DistriFlow di laptop: API + file front-end (folder public) di satu port.
// Di Vercel file ini TIDAK dipakai; Vercel memakai api/index.js dan menyajikan folder public lewat CDN.
const path = require("path");
const express = require("express");
const app = require("./app");

const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, "..", "..", "public")));

app.listen(PORT, "0.0.0.0", () => console.log(`DistriFlow berjalan di http://localhost:${PORT}`));
