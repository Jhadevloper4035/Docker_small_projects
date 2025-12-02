const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require('body-parser')

const healthRouter = require("./routes/health.js")
const keyValueRouter = require("./routes/store.js")

const app = express();
const PORT = process.env.PORT || 3000
app.use(bodyParser.json())

app.get("/" , (req,res) => {
    res.json({
        message : "Welcome to our Key-value-app"
    })
})
app.use("/health", healthRouter)
app.use("/store", keyValueRouter)



mongoose.connect(`mongodb://${process.env.MONGODB_HOST}/${process.env.KEY_VALUE_DB}`, {
    auth: {
        username: process.env.KEY_VALUE_USER,
        password: process.env.KEY_VALUE_PASSWORD
    },
    connectTimeoutMS: 500,
    maxPoolSize: 20,
    minPoolSize: 5
})
    .then(() => {
        console.log("Database connected successfully");

        app.listen(PORT, () => {
            console.log(`Server is listening on ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });



