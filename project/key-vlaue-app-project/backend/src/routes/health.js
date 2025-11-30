const healthRouter = require("express").Router();

// Health check — this should be before DB connection
healthRouter.get("/", (req, res) => {
    res.send("App is running fine!");
});

module.exports = healthRouter