import express from 'express';
import { getQuizResults, addQuizResult } from '../controllers/quizResultController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getQuizResults);
router.post('/', protect, addQuizResult);

export default router;
