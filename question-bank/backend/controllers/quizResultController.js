import asyncHandler from 'express-async-handler';
import QuizResult from '../models/QuizResult.js';

// @desc    Get user quiz results
// @route   GET /api/quiz-results
// @access  Private
const getQuizResults = asyncHandler(async (req, res) => {
    const results = await QuizResult.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(results);
});

// @desc    Add a quiz result
// @route   POST /api/quiz-results
// @access  Private
const addQuizResult = asyncHandler(async (req, res) => {
    const { language, topic, score, totalQuestions } = req.body;

    if (!language || !topic || score === undefined || !totalQuestions) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    const result = await QuizResult.create({
        user: req.user.id,
        language,
        topic,
        score,
        totalQuestions
    });

    res.status(201).json(result);
});

export {
    getQuizResults,
    addQuizResult,
};
