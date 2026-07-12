import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import toast from 'react-hot-toast';
import { ArrowLeft, BookOpen } from 'lucide-react';

const AddQuestion = () => {
    const { api } = useAuth();
    const navigate = useNavigate();

    const [tutorials, setTutorials] = useState([]);
    const [language, setLanguage] = useState('');
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState(['', '', '', '']);
    const [answer, setAnswer] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTutorials = async () => {
            try {
                const { data } = await api.get('/tutorials');
                setTutorials(data);
            } catch (error) {
                toast.error("Failed to fetch tutorials");
            } finally {
                setLoading(false);
            }
        };
        fetchTutorials();
    }, [api]);

    const handleOptionChange = (index, value) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/questions', {
                language,
                question,
                options,
                answer: parseInt(answer)
            });
            toast.success('Question Added Successfully');
            setQuestion('');
            setOptions(['', '', '', '']);
            setAnswer(0);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add question');
        }
    };

    const selectedTutorial = tutorials.find(t => t.id === language);

    return (
        <div className="min-h-screen bg-[#0a0f18] text-white">
            <AdminSidebar />
            <div className="md:ml-64 p-8 pt-24 max-w-5xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Add New Question</h1>
                    <p className="text-gray-400 mt-2">
                        {language
                            ? `Adding question to ${selectedTutorial?.title || language}`
                            : "Select a tutorial course to add questions to."}
                    </p>
                </div>

                {!language ? (
                    /* STEP 1: Select Tutorial Card */
                    loading ? (
                        <div className="text-center text-gray-500 py-10">Loading tutorials...</div>
                    ) : tutorials.length === 0 ? (
                        <div className="text-center bg-gray-800 rounded-xl p-8 border border-gray-700">
                            <BookOpen size={48} className="mx-auto text-gray-500 mb-4" />
                            <h2 className="text-xl font-bold mb-2">No Tutorials Found</h2>
                            <p className="text-gray-400 mb-4">You need to create a tutorial before adding questions.</p>
                            <button
                                onClick={() => navigate('/admin/tutorials/add')}
                                className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-lg transition"
                            >
                                Add Tutorial
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tutorials.map(t => (
                                <div
                                    key={t._id}
                                    onClick={() => setLanguage(t.id)}
                                    className="bg-gray-800 hover:bg-gray-700 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 cursor-pointer transition-all duration-300 shadow-lg group hover:-translate-y-1"
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <BookOpen size={24} />
                                        </div>
                                        <h3 className="text-xl font-bold">{t.title}</h3>
                                    </div>
                                    <p className="text-sm text-gray-400">ID: <span className="font-mono text-gray-300">{t.id}</span></p>
                                    <p className="text-sm text-gray-400 mt-2 line-clamp-2">{t.description}</p>
                                </div>
                            ))}
                        </div>
                    )
                ) : (
                    /* STEP 2: Add Question Form */
                    <div className="bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-700 max-w-3xl">
                        <button
                            onClick={() => setLanguage('')}
                            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
                        >
                            <ArrowLeft size={16} /> Back to Tutorials
                        </button>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Question Text */}
                            <div>
                                <label className="block text-gray-300 font-semibold mb-2">Question Text</label>
                                <textarea
                                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[120px] transition"
                                    placeholder="Enter question text here..."
                                    value={question}
                                    onChange={e => setQuestion(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Options */}
                            <div className="space-y-4 bg-gray-900/50 p-6 rounded-xl border border-gray-700/50">
                                <label className="block text-gray-300 font-semibold">Answer Options</label>
                                <p className="text-sm text-gray-400 mb-4">Provide 4 options and select the radio button next to the correct answer.</p>

                                {options.map((opt, idx) => (
                                    <div key={idx} className={`flex gap-3 items-center p-2 rounded-lg border ${answer === idx ? 'border-green-500/50 bg-green-500/10' : 'border-transparent'}`}>
                                        <span className="text-gray-500 font-bold w-6 text-center">{idx + 1}.</span>
                                        <input
                                            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition"
                                            placeholder={`Option ${idx + 1}`}
                                            value={opt}
                                            onChange={e => handleOptionChange(idx, e.target.value)}
                                            required
                                        />
                                        <div className="flex items-center justify-center p-2">
                                            <input
                                                type="radio"
                                                name="correctAnswer"
                                                checked={answer === idx}
                                                onChange={() => setAnswer(idx)}
                                                className="w-6 h-6 accent-green-500 cursor-pointer"
                                                title="Mark as correct answer"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Submit */}
                            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition mt-4 shadow-lg shadow-blue-900/20">
                                Save Question
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AddQuestion;
