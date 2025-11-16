const express = require('express');
const router = express.Router();
const {
  createNote,
  getAllNotes,
  deleteNote,
} = require('../controllers/noteController');
const auth = require('../middleware/auth'); // We will create this later

// @route   POST /api/notes
// @desc    Create a note
// @access  Private
router.post('/', auth, createNote);

// @route   GET /api/notes
// @desc    Get all notes
// @access  Private
router.get('/', auth, getAllNotes);

// @route   DELETE /api/notes/:id
// @desc    Delete a note
// @access  Private
router.delete('/:id', auth, deleteNote);

module.exports = router;
