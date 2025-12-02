const Notebook = require('../models/Notebook');

// @desc    Create a new notebook
// @route   POST /api/notebooks
// @access  Public
const createNotebook = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validate required field
    if (!name) {
      return res.status(400).json({ 
        error: 'Name is required' 
      });
    }

    const notebook = await Notebook.create({
      name,
      description: description || ''
    });

    res.status(201).json(notebook);
  } catch (error) {
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Get all notebooks
// @route   GET /api/notebooks
// @access  Public
const getAllNotebooks = async (req, res) => {
  try {
    const notebooks = await Notebook.find().sort({ createdAt: -1 });
    res.status(200).json(notebooks);
  } catch (error) {
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Get single notebook by ID
// @route   GET /api/notebooks/:id
// @access  Public
const getNotebookById = async (req, res) => {
  try {
    const notebook = await Notebook.findById(req.params.id);

    if (!notebook) {
      return res.status(404).json({ 
        error: 'Notebook not found' 
      });
    }

    res.status(200).json(notebook);
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        error: 'Notebook not found' 
      });
    }
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Update notebook by ID
// @route   PUT /api/notebooks/:id
// @access  Public
const updateNotebook = async (req, res) => {
  try {
    const { name, description } = req.body;

    const notebook = await Notebook.findById(req.params.id);

    if (!notebook) {
      return res.status(404).json({ 
        error: 'Notebook not found' 
      });
    }

    // Update fields if provided
    if (name !== undefined) notebook.name = name;
    if (description !== undefined) notebook.description = description;

    const updatedNotebook = await notebook.save();

    res.status(200).json(updatedNotebook);
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        error: 'Notebook not found' 
      });
    }
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Delete notebook by ID
// @route   DELETE /api/notebooks/:id
// @access  Public
const deleteNotebook = async (req, res) => {
  try {
    const notebook = await Notebook.findById(req.params.id);

    if (!notebook) {
      return res.status(404).json({ 
        error: 'Notebook not found' 
      });
    }

    await Notebook.findByIdAndDelete(req.params.id);

    res.status(204).send();
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        error: 'Notebook not found' 
      });
    }
    res.status(500).json({ 
      error: error.message 
    });
  }
};

module.exports = {
  createNotebook,
  getAllNotebooks,
  getNotebookById,
  updateNotebook,
  deleteNotebook
};
