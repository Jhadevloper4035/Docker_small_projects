const bodyParser = require('body-parser')
const express = require('express')



const port = 3000
const app = express()

const users = []


app.use(bodyParser.json())
app.get("/", (req, res) => {
    res.send("Hello World!")

})

app.post("/user", (req, res) => {
    const userId = req.body.userId
    if (!userId) return res.status(400).send("Missing userId")

    if (users.includes(userId)) {
        res.status(404).send("User alreday exist")
    }
    users.push(userId)

    res.status(200).send("User Created Sucessfully")

})


app.get("/users", (req, res) => {

    res.status(200).json({ users })

})


app.listen(port, () => {
    console.log(`Server is running on port  ${port} `)
})

