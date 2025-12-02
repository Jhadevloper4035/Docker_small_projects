const Note = require('../models/Note');
const Notebook = require('../models/Notebook');

// @desc    Create a new note
// @route   POST /api/notes
// @access  Public
const createNote = async (req, res) => {
  try {
    const { title, content, notebookId } = req.body;

    // Validate required fields
    if (!title || !content) {
      return res.status(400).json({ 
        error: 'Title and content are required' 
      });
    }

    // If notebookId is provided, check if the notebook exists
    if (notebookId) {
      try {
        const notebook = await Notebook.findById(notebookId);
        if (!notebook) {
          return res.status(404).json({ 
            error: 'Notebook not found' 
          });
        }
      } catch (err) {
        // Invalid ObjectId format
        if (err.kind === 'ObjectId') {
          return res.status(404).json({ 
            error: 'Notebook not found' 
          });
        }
        throw err;
      }
    }

    const note = await Note.create({
      title,
      content,
      notebookId: notebookId || null
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Get all notes
// @route   GET /api/notes
// @access  Public
const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Public
const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ 
        error: 'Note not found' 
      });
    }

    res.status(200).json(note);
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        error: 'Note not found' 
      });
    }
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Update note by ID
// @route   PUT /api/notes/:id
// @access  Public
const updateNote = async (req, res) => {
  try {
    const { title, content, notebookId } = req.body;

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ 
        error: 'Note not found' 
      });
    }

    // If notebookId is provided and not null, check if the notebook exists
    if (notebookId && notebookId !== null) {
      try {
        const notebook = await Notebook.findById(notebookId);
        if (!notebook) {
          return res.status(404).json({ 
            error: 'Notebook not found' 
          });
        }
      } catch (err) {
        // Invalid ObjectId format
        if (err.kind === 'ObjectId') {
          return res.status(404).json({ 
            error: 'Notebook not found' 
          });
        }
        throw err;
      }
    }

    // Update fields if provided
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (notebookId !== undefined) note.notebookId = notebookId;

    const updatedNote = await note.save();

    res.status(200).json(updatedNote);
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        error: 'Note not found' 
      });
    }
    res.status(500).json({ 
      error: error.message 
    });
  }
};

// @desc    Delete note by ID
// @route   DELETE /api/notes/:id
// @access  Public
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ 
        error: 'Note not found' 
      });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(204).send();
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ 
        error: 'Note not found' 
      });
    }
    res.status(500).json({ 
      error: error.message 
    });
  }
};

module.exports = {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote
};
