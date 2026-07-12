import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import AdminSidebar from './AdminSidebar';
import { Trash2, MessageSquare, Quote } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageReviews = () => {
    const { api } = useAuth();
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const { data } = await api.get('/reviews');
            setReviews(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this review?')) return;
        try {
            await api.delete(`/reviews/${id}`);
            toast.success('Review Deleted');
            setReviews(reviews.filter(r => r._id !== id));
        } catch (error) {
            toast.error('Failed to delete review');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-inter">
            <AdminSidebar />

            <div className="md:ml-64 p-8 pt-24">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                            Manage Reviews
                        </h1>
                        <p className="text-gray-400 mt-1">See what users are saying about the platform.</p>
                    </div>
                    <span className="bg-gray-800 px-4 py-1 rounded-full text-sm text-gray-300 border border-gray-700">
                        Total: {reviews.length}
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {reviews.map((rev) => (
                        <div key={rev._id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-700 hover:border-sky-500/30 transition group relative">

                            <div className="absolute top-4 right-4">
                                <button
                                    onClick={() => handleDelete(rev._id)}
                                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
                                    title="Delete Review"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <div className="flex items-start gap-4 mb-4">
                                <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400">
                                    <Quote size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-100">{rev.name}</h3>
                                    <span className="text-xs text-blue-400 uppercase tracking-wider font-semibold">
                                        {rev.profession}
                                    </span>
                                </div>
                            </div>

                            <p className="text-gray-300 text-sm italic mb-4 leading-relaxed">
                                "{rev.review}"
                            </p>

                            {rev.more && (
                                <div className="mt-4 pt-4 border-t border-gray-700/50">
                                    <p className="text-xs text-gray-500 font-semibold mb-1 uppercase">Detailed Feedback</p>
                                    <p className="text-xs text-gray-400 bg-gray-900/50 p-2 rounded">
                                        {rev.more}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}

                    {reviews.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center p-20 text-gray-500 border-2 border-dashed border-gray-800 rounded-2xl">
                            <MessageSquare size={48} className="mb-4 opacity-20" />
                            <p>No reviews submitted yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageReviews;
