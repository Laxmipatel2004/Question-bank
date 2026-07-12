import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(email, password);
        if (res.success) {
            toast.success("Welcome Admin!");
        } else {
            toast.error(res.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
            <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-8 border border-red-900">

                <h2 className="text-2xl font-bold text-red-500 text-center mb-6">
                    Admin Login
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-600"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-red-700 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition"
                    >
                        Access Admin Panel
                    </button>
                </form>

                <p className="text-center text-gray-400 text-sm mt-6">
                    Need admin access?{" "}
                    <Link to="/admin/register" className="text-red-500 cursor-pointer hover:underline">
                        Register Admin
                    </Link>
                </p>
            </div>
        </div>
    );
}
