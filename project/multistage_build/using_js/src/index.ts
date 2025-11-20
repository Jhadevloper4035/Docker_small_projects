// index.js
import express from 'express'
const app = express();

// Middleware
app.use(express.json());

// Default Route
app.get("/", (req, res) => {
  res.send("Welcome to My Express App!");
});

// Example Route
app.get("/about", (req, res) => {
  res.json({ message: "About route working!" });
});

// POST Example
app.post("/submit", (req, res) => {
  res.json({
    message: "Data received!",
    data: req.body
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
