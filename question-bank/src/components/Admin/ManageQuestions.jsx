import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { Trash2, Plus, Filter, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageQuestions = () => {
    const { api } = useAuth();
    const [questions, setQuestions] = useState([]);
    const [filter, setFilter] = useState('');
    const [tutorials, setTutorials] = useState([]);

    useEffect(() => {
        fetchQuestions();
        fetchTutorials();
    }, [filter]);

    const fetchQuestions = async () => {
        try {
            const endpoint = filter ? `/questions?language=${filter}` : '/questions';
            const { data } = await api.get(endpoint);
            setQuestions(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchTutorials = async () => {
        try {
            const { data } = await api.get('/tutorials');
            setTutorials(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/questions/${id}`);
            toast.success('Question Deleted');
            setQuestions(questions.filter(q => q._id !== id));
        } catch (error) {
            toast.error('Failed to delete question');
        }
    };

    // Group questions by language/tutorial
    const groupedQuestions = questions.reduce((acc, q) => {
        if (!acc[q.language]) {
            acc[q.language] = [];
        }
        acc[q.language].push(q);
        return acc;
    }, {});

    const getTutorialTitle = (languageId) => {
        const tut = tutorials.find(t => t.id === languageId);
        return tut ? tut.title : languageId;
    };

    return (
        <div className="min-h-screen bg-[#0a0f18] text-white">
            <AdminSidebar />
            <div className="md:ml-64 p-8 pt-24 max-w-6xl mx-auto">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">Manage Questions</h1>
                        <p className="text-gray-400 mt-1">Organize and manage all tutorial questions properly.</p>
                    </div>
                    <Link to="/admin/questions/add" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-900/20 font-bold transition">
                        <Plus size={20} /> Add New Question
                    </Link>
                </div>

                {/* Filter */}
                <div className="mb-8 flex items-center gap-3 bg-gray-900 border border-gray-800 p-4 rounded-xl">
                    <Filter className="text-gray-400" />
                    <span className="text-gray-300 font-semibold text-sm uppercase tracking-wider">Filter by Tutorial:</span>
                    <select
                        className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none flex-1 max-w-xs"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="">All Tutorials</option>
                        {tutorials.map(t => (
                            <option key={t._id} value={t.id}>{t.title}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-10">
                    {Object.keys(groupedQuestions).length === 0 ? (
                        <div className="text-center bg-gray-900 border border-gray-800 rounded-2xl p-12">
                            <BookOpen size={48} className="mx-auto text-gray-600 mb-4" />
                            <h3 className="text-xl font-bold text-gray-300 mb-2">No Questions Found</h3>
                            <p className="text-gray-500">There are currently no questions available.</p>
                        </div>
                    ) : (
                        Object.keys(groupedQuestions).map(language => (
                            <div key={language} className="bg-gray-900/50 rounded-2xl border border-gray-800 shadow-xl overflow-hidden">
                                <div className="bg-gray-800/80 px-6 py-4 border-b border-gray-700 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                                        <BookOpen size={20} />
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-100 capitalize">
                                        {getTutorialTitle(language)}
                                    </h2>
                                    <span className="ml-2 bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs font-bold border border-gray-600">
                                        {groupedQuestions[language].length} Questions
                                    </span>
                                </div>

                                <div className="p-6 grid grid-cols-1 gap-4">
                                    {groupedQuestions[language].map((q, idx) => (
                                        <div key={q._id} className="bg-gray-800 rounded-xl p-5 shadow-lg border border-gray-700 hover:border-blue-500/50 transition-colors group">
                                            <div className="flex justify-between items-start gap-4">
                                                <div className="flex gap-4">
                                                    <div className="text-blue-500 font-bold text-xl mt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                                                        #{idx + 1}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg font-bold text-gray-100 mb-4 leading-relaxed">{q.question}</h3>
                                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                                                            {q.options.map((opt, optIdx) => (
                                                                <li
                                                                    key={optIdx}
                                                                    className={`flex items-center gap-2 p-2 rounded-lg ${optIdx === q.answer ? 'bg-green-500/10 text-green-400 font-bold border border-green-500/30' : 'bg-gray-900/50 text-gray-400 border border-gray-700/50'}`}
                                                                >
                                                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${optIdx === q.answer ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-gray-800 border border-gray-600'}`}>
                                                                        {String.fromCharCode(65 + optIdx)}
                                                                    </div>
                                                                    {opt}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleDelete(q._id)}
                                                    className="text-gray-500 hover:text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-colors cursor-pointer"
                                                    title="Delete Question"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageQuestions;
