require('dotenv').config();
const bodyParser = require('body-parser');
const express = require('express');
const mongoose = require("mongoose")
// const notebookRoutes = require('./routes/notebookRoutes');

const app = express();
const PORT = process.env.PORT || 3001;


// Middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json())

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).send('Hello form notes server');
});



// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

mongoose.connect(process.env.DB_URL).then(() => {
  console.log("Connecting to MongoDb! Staring server ")
  app.listen(PORT, () => {
  console.log(`Notes server is running on port ${PORT}`);
});
}).catch(err => {
  console.log("Something went wrong")
  console.error(err)
})




