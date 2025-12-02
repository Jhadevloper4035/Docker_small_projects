const express = require('express');
const router = express.Router();
const {
  createNotebook,
  getAllNotebooks,
  getNotebookById,
  updateNotebook,
  deleteNotebook
} = require('../controllers/notebookController');

// POST /api/notebooks - Create a new notebook
router.post('/', createNotebook);

// GET /api/notebooks - Get all notebooks
router.get('/', getAllNotebooks);

// GET /api/notebooks/:id - Get notebook by ID
router.get('/:id', getNotebookById);

// PUT /api/notebooks/:id - Update notebook by ID
router.put('/:id', updateNotebook);

// DELETE /api/notebooks/:id - Delete notebook by ID
router.delete('/:id', deleteNotebook);

module.exports = router;
