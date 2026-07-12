import express from 'express';
import { getReviews, createReview, deleteReview } from '../controllers/reviewController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getReviews);
router.get('/', getReviews);
router.post('/', protect, createReview); // Allow any logged in user
router.delete('/:id', protect, admin, deleteReview);

export default router;
