import mongoose from 'mongoose';

const questionSchema = mongoose.Schema(
    {
        language: {
            type: String,
            required: true,
            default: 'HTML' // Example default, usually set explicitly
        },
        topic: {
            type: String,
            required: true,
            default: 'General'
        },
        question: {
            type: String,
            required: true,
        },
        options: [{
            type: String,
            required: true,
        }],
        answer: {
            type: Number, // Storing index of correct answer (0-3) based on quizData format
            required: true,
        },
        tutorial: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Tutorial',
            required: false // Optional for now, but good for linking
        }
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('Question', questionSchema);
