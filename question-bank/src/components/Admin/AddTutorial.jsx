import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import toast from 'react-hot-toast';

const AddTutorial = () => {
    const { api } = useAuth();
    const navigate = useNavigate();

    const [title, setTitle] = useState('');
    const [id, setId] = useState('');
    const [playlist, setPlaylist] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tutorials', {
                id,
                title,
                playlist,
                questionsPath: `/questions/${id}` // Auto-generate path
            });
            toast.success('Tutorial Added Successfully');
            navigate('/admin/tutorials');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add tutorial');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <AdminSidebar />
            <div className="md:ml-64 p-8 pt-24 flex justify-center">
                <div className="w-full max-w-2xl bg-gray-800 rounded-xl p-8 shadow-xl border border-gray-700">
                    <h1 className="text-2xl font-bold mb-6">Add New Tutorial</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Tutorial ID (unique, lowercase)</label>
                            <input
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                                placeholder="e.g. nodejs, react"
                                value={id}
                                onChange={e => setId(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Title</label>
                            <input
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                                placeholder="e.g. Node.js Masterclass"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Playlist URL</label>
                            <input
                                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                                placeholder="https://youtube.com/..."
                                value={playlist}
                                onChange={e => setPlaylist(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition">
                            Create Tutorial
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddTutorial;
