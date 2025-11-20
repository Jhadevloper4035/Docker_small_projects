const express = require("express")


const app = express();
const PORT = process.env.PORT || 3000


app.get("/", (req, res) => {
    res.send(`Hello Form ${process.env.APP_Name}`)
})


app.listen(PORT, () => {
    console.log(`Server is running on port:${PORT}`)
})