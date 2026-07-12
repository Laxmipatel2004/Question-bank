import { useState, useEffect } from "react";
import axios from 'axios';
import { useAuth } from "../context/AuthContext";
import toast from 'react-hot-toast';
import { Link } from "react-router-dom";
import { MessageSquare, Quote, Star } from "lucide-react";

export default function ReviewsPage() {
    const [openIndex, setOpenIndex] = useState(null);
    const [reviews, setReviews] = useState([]);
    const { user, api } = useAuth();

    // Form state
    const [review, setReview] = useState('');
    const [more, setMore] = useState('');

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/reviews');
            setReviews(data);
        } catch (error) {
            console.error(error);
        }
    };

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/reviews', {
                name: user.name,
                profession: user.profession || 'Student',
                review,
                more
            });
            toast.success('Review Submitted!');
            setReview('');
            setMore('');
            fetchReviews(); // Refresh list
        } catch (error) {
            toast.error('Failed to submit review');
        }
    };

    return (
        <div className="min-h-screen bg-[#0b1d33] px-6 py-10 text-white pt-24 font-inter">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent mb-4">
                    What Our Students Say
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Join thousands of developers who have leveled up their skills with LearnHub.
                    Your feedback helps us grow.
                </p>
            </div>

            {/* Add Review Section */}
            <div className="max-w-3xl mx-auto mb-20 bg-[#112a46]/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-slate-700/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

                <h2 className="text-2xl font-bold mb-6 text-sky-400 flex items-center gap-3">
                    <MessageSquare className="w-6 h-6" /> Share Your Experience
                </h2>

                {user ? (
                    <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                        <div>
                            <label className="text-sm font-medium text-gray-300 block mb-2">Your Review</label>
                            <textarea
                                className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition resize-none"
                                placeholder="Tell us what you liked..."
                                rows="3"
                                value={review}
                                onChange={e => setReview(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-300 block mb-2">Detailed Feedback (Optional)</label>
                            <textarea
                                className="w-full bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition resize-none"
                                placeholder="Any specific technical feedback..."
                                rows="2"
                                value={more}
                                onChange={e => setMore(e.target.value)}
                            />
                        </div>
                        <button className="w-full bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-sky-900/20 transform hover:-translate-y-0.5">
                            Submit Review
                        </button>
                    </form>
                ) : (
                    <div className="text-center py-8 bg-slate-900/30 rounded-xl border border-slate-700 border-dashed">
                        <p className="text-gray-400 mb-4">Please login to write a review.</p>
                        <Link to="/login" className="inline-block bg-sky-600 hover:bg-sky-500 text-white px-6 py-2 rounded-full font-medium transition">
                            Login Now
                        </Link>
                    </div>
                )}
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reviews.map((member, index) => (
                    <div
                        key={index}
                        className="bg-[#112a46] rounded-2xl p-6 shadow-xl border border-slate-700/50 hover:border-sky-500/30 transition duration-300 flex flex-col group"
                    >
                        {/* Quote Icon */}
                        <Quote className="w-8 h-8 text-sky-500/20 mb-4 group-hover:text-sky-500/40 transition" />

                        {/* Review Content */}
                        <p className="text-slate-200 text-lg leading-relaxed mb-6 italic flex-grow">
                            "{member.review}"
                        </p>

                        {/* Author Info */}
                        <div className="flex justify-between items-end mt-auto pt-6 border-t border-slate-700/50">
                            <div>
                                <h2 className="text-lg font-bold text-white group-hover:text-sky-400 transition">{member.name}</h2>
                                <p className="text-sm text-slate-400 font-medium">
                                    {member.profession}
                                </p>
                            </div>

                            {/* More Info Toggle */}
                            {member.more && (
                                <button
                                    onClick={() => toggle(index)}
                                    className="text-sky-400 hover:text-sky-300 text-sm font-medium transition flex items-center gap-1"
                                >
                                    {openIndex === index ? "Less" : "More"}
                                </button>
                            )}
                        </div>

                        {/* Hidden More Info */}
                        <div className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden">
                                <p className="text-sm text-slate-400 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                                    {member.more}
                                </p>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}
