import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'user',
    });

    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            profession: user.profession,
            profileImg: user.profileImg,
            role: user.role,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid credentials');
    }
});

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id).select('-password');
    res.status(200).json(user);
});



// @desc    Update user quiz score
// @route   PUT /api/auth/score
// @access  Private
const updateScore = asyncHandler(async (req, res) => {
    const { score, totalQuestions } = req.body;
    const user = await User.findById(req.user.id);

    if (user) {
        user.stats.totalTests = (user.stats.totalTests || 0) + 1;

        const currentHigh = parseInt(user.stats.highestScore) || 0;
        const newScore = parseInt(score);
        if (newScore > currentHigh) {
            user.stats.highestScore = `${newScore}%`;
        }

        const oldAvg = parseInt(user.stats.averageScore) || 0;
        const oldTotal = user.stats.totalTests - 1;
        const newAvg = Math.round(((oldAvg * oldTotal) + newScore) / user.stats.totalTests);
        user.stats.averageScore = `${newAvg}%`;

        await user.save();
        res.json({ stats: user.stats });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});


// @desc    Get all users
// @route   GET /api/auth/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find({});
    res.json(users);
});

// @desc    Delete user
// @route   DELETE /api/auth/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

export {
    registerUser,
    loginUser,
    getMe,
    updateScore,
    getAllUsers,
    deleteUser
};
