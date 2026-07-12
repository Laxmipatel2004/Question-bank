import express from 'express';
import { getTutorials, createTutorial, deleteTutorial } from '../controllers/tutorialController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getTutorials);
router.post('/', protect, admin, createTutorial);
router.delete('/:id', protect, admin, deleteTutorial);

export default router;
