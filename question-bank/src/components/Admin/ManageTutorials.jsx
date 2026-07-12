import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { Trash2, Plus, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageTutorials = () => {
    const { api } = useAuth();
    const [tutorials, setTutorials] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const { data } = await api.get('/tutorials');
            setTutorials(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this tutorial?')) return;
        try {
            await api.delete(`/tutorials/${id}`);
            toast.success('Tutorial Deleted');
            setTutorials(tutorials.filter(t => t._id !== id));
        } catch (error) {
            toast.error('Failed to delete tutorial');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <AdminSidebar />
            <div className="md:ml-64 p-8 pt-24">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Manage Tutorials</h1>
                    <Link to="/admin/tutorials/add" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                        <Plus size={20} /> Add New
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tutorials.map((tut) => (
                        <div key={tut._id} className="bg-gray-800 rounded-xl p-5 shadow-lg border border-gray-700">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-gray-100">{tut.title}</h3>
                                <button onClick={() => handleDelete(tut._id)} className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-500/10">
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <p className="text-gray-400 text-sm mb-2"><span className="font-semibold text-gray-500">ID:</span> {tut.id}</p>

                            <div className="flex gap-2 mt-4">
                                {tut.playlist && (
                                    <a href={tut.playlist} target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300 text-sm flex items-center gap-1">
                                        Playlist <ExternalLink size={14} />
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageTutorials;
