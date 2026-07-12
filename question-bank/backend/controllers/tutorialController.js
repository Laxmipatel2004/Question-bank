import asyncHandler from 'express-async-handler';
import Tutorial from '../models/Tutorial.js';

// @desc    Get all tutorials
// @route   GET /api/tutorials
// @access  Public
const getTutorials = asyncHandler(async (req, res) => {
    const tutorials = await Tutorial.find();
    res.status(200).json(tutorials);
});

// @desc    Create a tutorial
// @route   POST /api/tutorials
// @access  Private/Admin
const createTutorial = asyncHandler(async (req, res) => {
    const { id, title, playlist, questionsPath } = req.body;

    if (!id || !title) {
        res.status(400);
        throw new Error('Please add id and title');
    }

    const tutorial = await Tutorial.create({
        id,
        title,
        playlist,
        questionsPath,
    });

    res.status(201).json(tutorial);
});

// @desc    Delete a tutorial
// @route   DELETE /api/tutorials/:id
// @access  Private/Admin
const deleteTutorial = asyncHandler(async (req, res) => {
    const tutorial = await Tutorial.findById(req.params.id);

    if (!tutorial) {
        res.status(404);
        throw new Error('Tutorial not found');
    }

    await tutorial.deleteOne();

    res.status(200).json({ id: req.params.id });
});

export {
    getTutorials,
    createTutorial,
    deleteTutorial,
};
