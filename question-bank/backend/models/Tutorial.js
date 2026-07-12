import mongoose from 'mongoose';

const tutorialSchema = mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
    },
    title: {
        type: String,
        required: true,
    },
    playlist: {
        type: String,
        default: '',
    },
    questionsPath: {
        type: String,
        default: '',
    },
});

export default mongoose.model('Tutorial', tutorialSchema);
