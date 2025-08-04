const express = require('express');
const router = express.Router();
const ideaController = require('../controllers/ideaController');

// Mock authentication middleware (to be replaced with real authentication)
const authenticateUser = (req, res, next) => {
  // In a real application, this would verify a JWT token
  // For now, we'll just attach a mock user
  req.user = { id: 'mock-user-id' };
  next();
};

// GET /api/ideas - Get all ideas
router.get('/', ideaController.getIdeas);

// GET /api/ideas/:id - Get a specific idea
router.get('/:id', ideaController.getIdeaById);

// POST /api/ideas - Create a new idea
router.post('/', authenticateUser, ideaController.createIdea);

// POST /api/ideas/:id/vote - Vote on an idea
router.post('/:id/vote', authenticateUser, ideaController.voteOnIdea);

module.exports = router;


