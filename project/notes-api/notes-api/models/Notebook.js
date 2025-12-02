const mongoose = require('mongoose');

const notebookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

const Notebook = mongoose.model('Notebook', notebookSchema);

module.exports = Notebook;
