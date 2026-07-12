import mongoose from 'mongoose';

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add a name'],
        },
        email: {
            type: String,
            required: [true, 'Please add an email'],
            unique: true,
        },
        password: {
            type: String,
            required: [true, 'Please add a password'],
        },
        profession: {
            type: String,
            default: 'Programming Learner',
        },
        profileImg: {
            type: String,
            default: '',
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        stats: {
            totalTests: { type: Number, default: 0 },
            highestScore: { type: String, default: '0%' },
            averageScore: { type: String, default: '0%' },
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('User', userSchema);
