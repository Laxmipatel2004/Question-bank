import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import AdminSidebar from './AdminSidebar';
import { Trash2, Users, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageUsers = () => {
    const { api } = useAuth();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            // Need to implement getAllUsers in backend, but for now we might lack it.
            // Wait, implementation plan said "NEW backend/controllers/userController.js". 
            // I haven't created that yet. 
            // I will use a direct route I'm about to add or mock it if needed for a sec.
            // Let's assume I'll add /api/users endpoint.
            // Updated endpoint to match auth routes
            const { data } = await api.get('/auth/users');
            setUsers(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this user?')) return;
        try {
            await api.delete(`/auth/users/${id}`);
            toast.success('User Deleted');
            setUsers(users.filter(u => u._id !== id));
        } catch (error) {
            toast.error('Failed to delete user');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-inter">
            <AdminSidebar />
            <div className="md:ml-64 p-8 pt-24">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                            Manage Users
                        </h1>
                        <p className="text-gray-400 mt-1">Track student progress and scores.</p>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                        <Users size={18} className="text-purple-400" />
                        <span className="font-bold">{users.length}</span> Users
                    </div>
                </div>

                <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-xl border border-gray-700">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-900/50 text-gray-400 border-b border-gray-700 text-sm uppercase">
                                <th className="p-4 rounded-tl-xl">User</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Total Tests</th>
                                <th className="p-4">High Score</th>
                                <th className="p-4">Avg Score</th>
                                <th className="p-4 rounded-tr-xl">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u._id} className="border-b border-gray-700 hover:bg-gray-700/50 transition">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img src={u.profileImg || `https://ui-avatars.com/api/?name=${u.name}&background=random`} className="w-10 h-10 rounded-full" alt="" />
                                            <div>
                                                <p className="font-bold text-white">{u.name}</p>
                                                <p className="text-xs text-gray-400">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${u.role === 'admin' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="p-4 font-semibold text-gray-300">
                                        {u.stats?.totalTests || 0}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-1 text-yellow-400 font-bold">
                                            <Trophy size={14} />
                                            {u.stats?.highestScore || '0%'}
                                        </div>
                                    </td>
                                    <td className="p-4 text-blue-400 font-semibold">
                                        {u.stats?.averageScore || '0%'}
                                    </td>
                                    <td className="p-4">
                                        {u.role !== 'admin' && (
                                            <button onClick={() => handleDelete(u._id)} className="text-gray-400 hover:text-red-500 transition p-2">
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {users.length === 0 && <div className="p-8 text-center text-gray-500">No users found.</div>}
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;
