import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, HelpCircle, Users, MessageSquare, UserPlus, CircleUserRound, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { label: "Profile", icon: CircleUserRound, path: "/admin/profile" },
    { label: "Tutorials", icon: FileText, path: "/admin/tutorials" },
    { label: "Questions", icon: HelpCircle, path: "/admin/questions" },
    { label: "Reviews", icon: MessageSquare, path: "/admin/reviews" },
    { label: "Users", icon: Users, path: "/admin/users" },
    { label: "Add Admin", icon: UserPlus, path: "/admin/register" },
];

const AdminSidebar = () => {
    const location = useLocation();
    const { user } = useAuth();
    const [avatarSrc, setAvatarSrc] = useState(null);

    useEffect(() => {
        if (!user) return;
        const saved = localStorage.getItem(`admin_profile_img_${user._id}`);
        setAvatarSrc(saved || user.profileImg || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=b91c1c`);
    }, [user]);

    return (
        <aside className="w-56 bg-[#080d13] border-r border-white/[0.05] min-h-screen fixed left-0 top-0 hidden md:flex flex-col z-40">
            {/* Brand */}
            <div className="px-5 py-5 border-b border-white/[0.05]">
                <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center">
                        <ShieldCheck size={14} className="text-white" />
                    </div>
                    <span className="text-[13px] font-semibold text-white tracking-wide">Admin Panel</span>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-0.5">
                <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest px-3 mb-3">Menu</p>
                {navItems.map(({ label, icon: Icon, path }) => {
                    const active = location.pathname === path;
                    return (
                        <Link
                            key={path}
                            to={path}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12.5px] font-medium transition-all duration-150
                                ${active
                                    ? "bg-red-600/15 text-red-400 border border-red-600/20"
                                    : "text-gray-500 hover:text-gray-200 hover:bg-white/[0.04] border border-transparent"
                                }`}
                        >
                            <Icon size={15} className={active ? "text-red-400" : "text-gray-500"} />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer user info */}
            {user && (
                <div className="px-4 py-4 border-t border-white/[0.05]">
                    <div className="flex items-center gap-2.5">
                        <img
                            src={avatarSrc || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=b91c1c`}
                            alt="admin"
                            className="w-7 h-7 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-gray-200 truncate">{user.name}</p>
                            <p className="text-[10px] text-gray-500 truncate capitalize">{user.role}</p>
                        </div>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default AdminSidebar;
