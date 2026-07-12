import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import toast from "react-hot-toast";
import { UserPlus, User, Mail, Lock, ShieldCheck } from "lucide-react";

export default function AdminRegister() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await register({ name, email, password, role: "admin" });
        setLoading(false);
        if (res.success) {
            toast.success("New admin account created!");
            navigate("/admin/dashboard");
        } else {
            toast.error(res.message || "Registration failed");
        }
    };

    const fields = [
        { label: "Full Name", type: "text", icon: User, value: name, onChange: setName, placeholder: "e.g. John Doe" },
        { label: "Email", type: "email", icon: Mail, value: email, onChange: setEmail, placeholder: "admin@example.com" },
        { label: "Password", type: "password", icon: Lock, value: password, onChange: setPassword, placeholder: "Min. 8 characters" },
    ];

    return (
        <div className="min-h-screen bg-[#080d13] text-gray-200">
            <AdminSidebar />

            <div className="md:ml-56 px-6 pt-16 pb-10">
                {/* Page heading */}
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-600 mb-0.5">Admin</p>
                    <h1 className="text-[18px] font-bold text-white">Add New Admin</h1>
                </div>

                <div className="max-w-md">
                    {/* Card */}
                    <div className="bg-[#0e1420] border border-white/[0.06] rounded-2xl overflow-hidden">
                        {/* Card header */}
                        <div className="px-6 py-4 border-b border-white/[0.05] flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-red-600/10 flex items-center justify-center">
                                <UserPlus size={15} className="text-red-400" />
                            </div>
                            <div>
                                <p className="text-[13px] font-semibold text-white">Create Admin Account</p>
                                <p className="text-[11px] text-gray-500">New user will have full admin access</p>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                            {fields.map(({ label, type, icon: Icon, value, onChange, placeholder }) => (
                                <div key={label}>
                                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                                        {label}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Icon size={13} className="text-gray-600" />
                                        </div>
                                        <input
                                            type={type}
                                            required
                                            value={value}
                                            onChange={(e) => onChange(e.target.value)}
                                            placeholder={placeholder}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-[13px] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-red-600/50 focus:ring-1 focus:ring-red-600/30 transition"
                                        />
                                    </div>
                                </div>
                            ))}

                            {/* Permission note */}
                            <div className="flex items-start gap-2.5 bg-red-600/5 border border-red-600/15 rounded-lg px-3 py-2.5 mt-1">
                                <ShieldCheck size={13} className="text-red-400 mt-0.5 shrink-0" />
                                <p className="text-[11px] text-gray-400 leading-relaxed">
                                    This account will have full admin privileges including access to all management features.
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-[13px] font-semibold text-white bg-red-600 hover:bg-red-500 disabled:opacity-50 transition mt-1"
                            >
                                {loading ? (
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <UserPlus size={14} />
                                )}
                                {loading ? "Creating..." : "Create Admin Account"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
