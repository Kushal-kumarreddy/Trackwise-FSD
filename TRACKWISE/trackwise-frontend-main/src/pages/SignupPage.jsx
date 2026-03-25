import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, ArrowRight, TrendingUp, ShieldCheck } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

const API_URL = "http://localhost:8080";

export default function SignupPage({ darkMode, setDarkMode }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !password || !confirm) {
            setError("Please fill in all fields.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        if (password !== confirm) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(`${API_URL}/auth/register`, { name, email, password });
            localStorage.setItem("tw_token", response.data.token);
            localStorage.setItem("tw_name", response.data.name);
            localStorage.setItem("tw_email", response.data.email);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const passwordStrength = () => {
        if (!password) return 0;
        if (password.length >= 10) return 100;
        if (password.length >= 6) return 60;
        return 30;
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans transition-colors duration-500">
            {/* Theme Toggle Button */}
            <div className="absolute top-6 right-6 z-50">
                <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>

            {/* Decorative Blobs */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-600/20 dark:bg-primary-600/20 rounded-full blur-[120px] pointer-events-none transition-smooth" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-pink-600/10 dark:bg-pink-600/10 rounded-full blur-[120px] pointer-events-none transition-smooth" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[480px] z-10"
            >
                <div className="glass bg-white/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 backdrop-blur-2xl transition-smooth">
                    {/* Logo Section */}
                    <div className="flex flex-col items-center mb-8">
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: -5 }}
                            className="bg-primary-600 p-3 rounded-2xl text-white shadow-xl shadow-primary-600/30 mb-3"
                        >
                            <TrendingUp size={28} />
                        </motion.div>
                        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight font-display bg-gradient-to-r from-primary-600 to-pink-500 dark:from-primary-400 dark:to-pink-400 bg-clip-text text-transparent">
                            TrackWise
                        </h1>
                    </div>

                    <div className="space-y-6">
                        <div className="text-center">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Create Account</h2>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Join the elite club of expense trackers</p>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-500/10 border border-red-500/50 text-red-500 dark:text-red-400 px-4 py-3 rounded-xl text-xs text-center font-medium"
                            >
                                {error}
                            </motion.div>
                        )}

                        <form onSubmit={handleSignup} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-500 dark:group-focus-within:text-primary-400 transition-colors" size={18} />
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-primary-500 dark:focus:border-primary-500 rounded-2xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white outline-none transition-smooth placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-500 dark:group-focus-within:text-primary-400 transition-colors" size={18} />
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-primary-500 dark:focus:border-primary-500 rounded-2xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white outline-none transition-smooth placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest ml-1">Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-500 dark:group-focus-within:text-primary-400 transition-colors" size={18} />
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-primary-500 dark:focus:border-primary-500 rounded-2xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white outline-none transition-smooth placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                        />
                                    </div>
                                    {password && (
                                        <div className="px-1 pt-1">
                                            <div className="h-1 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${passwordStrength()}%` }}
                                                    className={`h-full ${passwordStrength() === 100 ? 'bg-green-500' :
                                                        passwordStrength() >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                                                        }`}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-slate-500 dark:text-slate-500 uppercase tracking-widest ml-1">Confirm</label>
                                    <div className="relative group">
                                        <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-primary-500 dark:group-focus-within:text-primary-400 transition-colors" size={18} />
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            value={confirm}
                                            onChange={(e) => setConfirm(e.target.value)}
                                            className={`w-full bg-slate-100 dark:bg-slate-800/50 border ${confirm ? (confirm === password ? 'border-green-500/50' : 'border-red-500/50') : 'border-slate-200 dark:border-slate-700'} focus:border-primary-500 rounded-2xl pl-12 pr-4 py-3.5 text-slate-900 dark:text-white outline-none transition-smooth placeholder:text-slate-400 dark:placeholder:text-slate-600`}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white font-black py-4 rounded-2xl transition-smooth shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2 group mt-6 active:scale-95"
                            >
                                {loading ? "Creating Account..." : (
                                    <>
                                        Create Account
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="text-center pt-2">
                            <p className="text-slate-500 dark:text-slate-500 text-sm">
                                Already member?{" "}
                                <Link to="/" className="text-primary-600 dark:text-primary-400 font-bold hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                <p className="text-center text-slate-400 dark:text-slate-600 text-[10px] mt-6 uppercase tracking-widest font-black opacity-50">
                    Secure Encryption • 256-bit AES • GDPR Compliant
                </p>
            </motion.div>
        </div>
    );
}
