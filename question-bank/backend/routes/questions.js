import express from 'express';
import { getQuestions, getTopics, addQuestion, deleteQuestion } from '../controllers/questionController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/topics', getTopics);
router.get('/', getQuestions);
router.post('/', protect, admin, addQuestion);
router.delete('/:id', protect, admin, deleteQuestion);

export default router;
