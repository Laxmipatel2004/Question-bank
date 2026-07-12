import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
    LogOut, Camera, ShieldCheck, BadgeCheck,
    Mail, User, Briefcase, Key
} from "lucide-react";
import AdminSidebar from "./AdminSidebar";

export default function AdminProfile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [profileImg, setProfileImg] = useState(null);

    useEffect(() => {
        const saved = localStorage.getItem(`admin_profile_img_${user?._id}`);
        if (saved) setProfileImg(saved);
        else if (user?.profileImg) setProfileImg(user.profileImg);
    }, [user]);

    if (!user || user.role !== "admin") {
        navigate("/admin/login");
        return null;
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result;
            setProfileImg(base64);
            localStorage.setItem(`admin_profile_img_${user?._id}`, base64);
        };
        reader.readAsDataURL(file);
    };

    const infoRows = [
        { icon: User, label: "Full Name", value: user.name },
        { icon: Mail, label: "Email", value: user.email },
        { icon: Briefcase, label: "Profession", value: user.profession || "System Administrator" },
        { icon: Key, label: "Role", value: user.role, badge: true },
    ];

    return (
        <div className="min-h-screen bg-[#080d13] text-gray-200">
            <AdminSidebar />

            <div className="md:ml-56 px-6 pt-16 pb-10">
                {/* Page heading */}
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-600 mb-1">Admin</p>
                    <h1 className="text-[18px] font-bold text-white">My Profile</h1>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">

                    {/* ── Hero Card ── */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#0e1420]">
                        {/* Banner gradient */}
                        <div className="h-28 bg-gradient-to-br from-red-950/70 via-[#0e1420] to-[#0e1420] relative">
                            <div className="absolute inset-0 opacity-30"
                                style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #dc2626 0%, transparent 60%)" }} />
                            {/* grid texture */}
                            <div className="absolute inset-0 opacity-[0.04]"
                                style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
                        </div>

                        {/* Avatar anchored to banner bottom */}
                        <div className="px-6 pb-6">
                            <div className="flex items-end gap-5 -mt-10 mb-5">
                                <div className="relative group shrink-0">
                                    <div className="w-20 h-20 rounded-xl border-2 border-[#0e1420] overflow-hidden ring-2 ring-red-600/40 shadow-lg shadow-red-950/40">
                                        <img
                                            src={profileImg || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}&backgroundColor=b91c1c`}
                                            alt="avatar"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    {/* Camera overlay */}
                                    <label className="absolute inset-0 rounded-xl bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer">
                                        <Camera size={16} className="text-white" />
                                        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                                    </label>
                                    {/* Shield badge */}
                                    <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-red-600 rounded-md flex items-center justify-center shadow">
                                        <ShieldCheck size={11} className="text-white" />
                                    </div>
                                </div>

                                <div className="pb-1">
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <BadgeCheck size={13} className="text-red-400" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">Authorized</span>
                                    </div>
                                    <h2 className="text-[16px] font-bold text-white leading-tight">{user.name}</h2>
                                    <p className="text-[12px] text-gray-500 mt-0.5">{user.profession || "System Administrator"}</p>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-white/[0.05] mb-5" />

                            {/* Info rows */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {infoRows.map(({ icon: Icon, label, value, badge }) => (
                                    <div key={label} className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 hover:border-red-600/20 transition">
                                        <div className="w-7 h-7 rounded-lg bg-red-600/10 flex items-center justify-center shrink-0">
                                            <Icon size={13} className="text-red-400" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-600 mb-0.5">{label}</p>
                                            {badge ? (
                                                <span className="inline-block text-[11px] font-bold capitalize px-2 py-0.5 rounded-md bg-red-600/15 text-red-400 border border-red-600/20">
                                                    {value}
                                                </span>
                                            ) : (
                                                <p className="text-[12.5px] font-medium text-gray-200 truncate">{value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Change Photo hint ── */}
                    <p className="text-[11px] text-gray-600 text-center">
                        Hover over your avatar to change the profile photo.
                    </p>

                    {/* ── Sign Out ── */}
                    <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12.5px] font-semibold text-red-400 border border-red-600/20 bg-red-600/5 hover:bg-red-600/10 hover:border-red-500/40 transition"
                    >
                        <LogOut size={14} /> Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}
