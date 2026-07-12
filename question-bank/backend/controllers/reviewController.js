import asyncHandler from 'express-async-handler';
import Review from '../models/Review.js';

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public
const getReviews = asyncHandler(async (req, res) => {
    const reviews = await Review.find();
    res.status(200).json(reviews);
});

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private/Admin
const createReview = asyncHandler(async (req, res) => {
    const { name, profession, review, more } = req.body;

    if (!name || !review) {
        res.status(400);
        throw new Error('Please add name and review');
    }

    const newReview = await Review.create({
        name,
        profession,
        review,
        more,
    });

    res.status(201).json(newReview);
});

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
const deleteReview = asyncHandler(async (req, res) => {
    const review = await Review.findById(req.params.id);

    if (!review) {
        res.status(404);
        throw new Error('Review not found');
    }

    await review.deleteOne();

    res.status(200).json({ id: req.params.id });
});

export {
    getReviews,
    createReview,
    deleteReview,
};
