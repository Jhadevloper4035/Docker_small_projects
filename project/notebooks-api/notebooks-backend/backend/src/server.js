require('dotenv').config();
const bodyParser = require('body-parser');
const express = require('express');
// const notebookRoutes = require('./routes/notebookRoutes');

const app = express();
const PORT = process.env.PORT || 80;


// Middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json())

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).send('up');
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

app.listen(PORT, () => {
  console.log(`Notebooks server is running on port ${PORT}`);
});