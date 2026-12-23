const express = require("express");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const file = path.join(__dirname, "data", "feedback.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let feedback = JSON.parse(fs.readFileSync(file, "utf8"));

function save(next) {
  fs.writeFileSync(file, JSON.stringify(next, null, 2));
  feedback = next;
}

app.get("/api/feedback", (req, res) => {
  res.json(feedback);
});

app.post("/api/feedback", (req, res) => {
  const { name, eventName, rating, comment = "" } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof eventName !== "string" || !eventName.trim() ||
      !Number.isInteger(rating) || rating < 1 || rating > 5 ||
      typeof comment !== "string") {
    return res.status(400).json({ message: "Nama, acara, dan rating 1–5 wajib diisi." });
  }

  const item = {
    id: randomUUID(),
    name: name.trim(),
    eventName: eventName.trim(),
    rating,
    comment: comment.trim(),
    status: "open"
  };
  save([...feedback, item]);
  res.status(201).json(item);
});

app.put("/api/feedback/:id", (req, res) => {
  const index = feedback.findIndex(item => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Feedback tidak ditemukan." });

  const { status } = req.body || {};
  if (!["open", "resolved"].includes(status)) {
    return res.status(400).json({ message: "Status harus open atau resolved." });
  }

  const updated = { ...feedback[index], status };
  save(feedback.map(item => item.id === updated.id ? updated : item));
  res.json(updated);
});

app.delete("/api/feedback/:id", (req, res) => {
  if (!feedback.some(item => item.id === req.params.id)) {
    return res.status(404).json({ message: "Feedback tidak ditemukan." });
  }
  save(feedback.filter(item => item.id !== req.params.id));
  res.status(204).end();
});

if (require.main === module) { app.listen(PORT, () => console.log("Server running at http://localhost:" + PORT)); }
module.exports = app;
