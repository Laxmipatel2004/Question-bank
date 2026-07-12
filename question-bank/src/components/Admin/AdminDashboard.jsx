import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip,
    ResponsiveContainer, CartesianGrid,
    PieChart, Pie, Cell
} from 'recharts';
import { BookOpen, HelpCircle, MessageSquare, TrendingUp } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

const AdminDashboard = () => {
    const { user, api } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({ tutorials: 0, reviews: 0, questions: 0 });

    const barData = [
        { name: 'HTML', q: 20 },
        { name: 'CSS', q: 15 },
        { name: 'JS', q: 35 },
        { name: 'React', q: 10 },
        { name: 'Node', q: 5 },
    ];

    useEffect(() => {
        if (!user || user.role !== 'admin') { navigate('/admin/login'); return; }
        (async () => {
            try {
                const [t, r, q] = await Promise.all([
                    api.get('/tutorials'),
                    api.get('/reviews'),
                    api.get('/questions'),
                ]);
                setStats({ tutorials: t.data.length, reviews: r.data.length, questions: q.data.length });
            } catch (e) { console.error(e); }
        })();
    }, [user, navigate, api]);

    if (!user) return null;

    const statCards = [
        { label: 'Tutorials', value: stats.tutorials, icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/15' },
        { label: 'Questions', value: stats.questions, icon: HelpCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/15' },
        { label: 'Reviews', value: stats.reviews, icon: MessageSquare, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15' },
    ];

    const pieData = [
        { name: 'Tutorials', value: stats.tutorials || 1 },
        { name: 'Reviews', value: stats.reviews || 1 },
        { name: 'Questions', value: stats.questions || 1 },
    ];

    return (
        <div className="min-h-screen bg-[#080d13] text-gray-300">
            <AdminSidebar />

            <div className="md:ml-56 px-6 pt-16 pb-10">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-600 mb-0.5">Overview</p>
                        <h1 className="text-[18px] font-bold text-white">Dashboard</h1>
                    </div>
                    <div className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.06] rounded-lg px-3 py-1.5">
                        <TrendingUp size={13} className="text-emerald-400" />
                        <span className="text-[11px] font-semibold text-emerald-400">Live</span>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {statCards.map(({ label, value, icon: Icon, color, bg, border }) => (
                        <div key={label} className={`bg-[#0e1420] border ${border} rounded-xl p-4 flex items-center gap-4 hover:border-opacity-40 transition`}>
                            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
                                <Icon size={16} className={color} />
                            </div>
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-600">{label}</p>
                                <p className={`text-[22px] font-bold leading-tight ${color}`}>{value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Bar Chart */}
                    <div className="bg-[#0e1420] border border-white/[0.05] rounded-xl p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-4">Questions per Language</p>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={barData} barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
                                    <XAxis dataKey="name" stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <YAxis stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#ffffff05' }}
                                        contentStyle={{ backgroundColor: '#0e1420', border: '1px solid #1f2937', borderRadius: '8px', fontSize: '12px' }}
                                        labelStyle={{ color: '#9ca3af' }}
                                        itemStyle={{ color: '#f87171' }}
                                    />
                                    <Bar dataKey="q" fill="#dc2626" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Pie Chart */}
                    <div className="bg-[#0e1420] border border-white/[0.05] rounded-xl p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-600 mb-4">Content Distribution</p>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={74} paddingAngle={4} dataKey="value" stroke="none">
                                        {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0e1420', border: '1px solid #1f2937', borderRadius: '8px', fontSize: '12px' }}
                                        itemStyle={{ color: '#d1d5db' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex justify-center gap-4 mt-2">
                            {pieData.map((d, i) => (
                                <div key={d.name} className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                    <span className="text-[11px] text-gray-500">{d.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
