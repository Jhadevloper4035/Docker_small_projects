"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// index.js
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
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
