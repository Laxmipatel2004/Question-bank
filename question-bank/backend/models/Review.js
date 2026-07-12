import mongoose from 'mongoose';

const reviewSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    profession: {
        type: String,
        required: true,
    },
    review: {
        type: String,
        required: true,
    },
    more: {
        type: String,
        default: '',
    },
});

export default mongoose.model('Review', reviewSchema);
