import asyncHandler from 'express-async-handler';
import Question from '../models/Question.js';

// @desc    Get questions (optional filter by language)
// @route   GET /api/questions
// @access  Public
const getQuestions = asyncHandler(async (req, res) => {
    const { language, topic, limit } = req.query;
    let query = {};
    if (language) {
        query.language = language;
    }
    if (topic) {
        query.topic = topic;
    }
    
    let dbQuery = Question.find(query);
    if (limit) {
        dbQuery = dbQuery.limit(parseInt(limit));
    }
    const questions = await dbQuery;
    res.status(200).json(questions);
});

// @desc    Get distinct topics for a language
// @route   GET /api/questions/topics
// @access  Public
const getTopics = asyncHandler(async (req, res) => {
    const { language } = req.query;
    if (!language) {
        res.status(400);
        throw new Error('Please provide a language');
    }
    const topics = await Question.distinct('topic', { language: new RegExp(`^${language}$`, 'i') });
    res.status(200).json(topics);
});

// @desc    Add a question
// @route   POST /api/questions
// @access  Private/Admin
const addQuestion = asyncHandler(async (req, res) => {
    const { language, question, options, answer } = req.body;

    if (!language || !question || !options || answer === undefined) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    const newQuestion = await Question.create({
        language,
        question,
        options,
        answer,
    });

    res.status(201).json(newQuestion);
});

// @desc    Delete a question
// @route   DELETE /api/questions/:id
// @access  Private/Admin
const deleteQuestion = asyncHandler(async (req, res) => {
    const question = await Question.findById(req.params.id);

    if (!question) {
        res.status(404);
        throw new Error('Question not found');
    }

    await question.deleteOne();

    res.status(200).json({ id: req.params.id });
});

export {
    getQuestions,
    getTopics,
    addQuestion,
    deleteQuestion,
};
