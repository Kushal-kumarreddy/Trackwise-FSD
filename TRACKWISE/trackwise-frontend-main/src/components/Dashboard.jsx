import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Bar } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import {
    LogOut,
    Moon,
    Sun,
    Plus,
    Trash2,
    Edit2,
    TrendingUp,
    IndianRupee,
    Calendar,
    PieChart as PieIcon,
    ChevronRight,
    Filter,
    X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/cn";
import ThemeToggle from "./ThemeToggle";

export default function Dashboard({ darkMode, setDarkMode }) {
    const [expenses, setExpenses] = useState([]);
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedYear, setSelectedYear] = useState("");
    const [editingId, setEditingId] = useState(null);

    const navigate = useNavigate();

    // Create axios instance with auth header
    const authAxios = axios.create({
        baseURL: "http://localhost:8080",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("tw_token")}`
        }
    });

    const handleLogout = () => {
        localStorage.removeItem("tw_token");
        localStorage.removeItem("tw_name");
        localStorage.removeItem("tw_email");
        localStorage.removeItem("tw_logged_in");
        navigate("/");
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            const response = await authAxios.get("/expenses");
            setExpenses(response.data);
        } catch (err) {
            if (err.response?.status === 401) handleLogout();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !amount || !category || !date) {
            return;
        }

        const data = {
            title,
            amount: parseFloat(amount),
            category,
            date
        };

        try {
            if (editingId) {
                await authAxios.put(`/expenses/${editingId}`, data);
                setEditingId(null);
            } else {
                await authAxios.post("/expenses", data);
            }

            setTitle("");
            setAmount("");
            setCategory("");
            setDate("");
            fetchExpenses();
        } catch (err) {
            if (err.response?.status === 401) handleLogout();
        }
    };

    const deleteExpense = async (id) => {
        try {
            await authAxios.delete(`/expenses/${id}`);
            fetchExpenses();
        } catch (err) {
            if (err.response?.status === 401) handleLogout();
        }
    };

    const editExpense = (expense) => {
        setEditingId(expense.id);
        setTitle(expense.title);
        setAmount(expense.amount);
        setCategory(expense.category);
        setDate(expense.date);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setTitle("");
        setAmount("");
        setCategory("");
        setDate("");
    };

    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = currentYear - 5; i <= currentYear + 2; i++) {
        years.push(i);
    }

    const monthFilter = selectedYear && selectedMonth ? `${selectedYear}-${selectedMonth}` : "";
    const filteredExpenses = monthFilter
        ? expenses.filter((exp) => exp.date.startsWith(monthFilter))
        : expenses;

    const totalExpense = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const averageExpense = filteredExpenses.length > 0 ? totalExpense / filteredExpenses.length : 0;

    const categorySummary = filteredExpenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
    }, {});

    const topCategory = Object.entries(categorySummary).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

    const pieData = {
        labels: Object.keys(categorySummary),
        datasets: [{
            data: Object.values(categorySummary),
            backgroundColor: ["#6366F1", "#EC4899", "#F59E0B", "#10B981", "#3B82F6", "#EF4444"]
        }]
    };

    const getLastSixMonthsData = () => {
        const today = new Date();
        const data = [];

        for (let i = 5; i >= 0; i--) {
            const dateObj = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const year = dateObj.getFullYear();
            const month = String(dateObj.getMonth() + 1).padStart(2, "0");
            const label = dateObj.toLocaleString("default", { month: "short" });
            const total = expenses
                .filter((exp) => exp.date.startsWith(`${year}-${month}`))
                .reduce((sum, exp) => sum + exp.amount, 0);
            data.push({ label: `${label} ${year}`, total });
        }
        return data;
    };

    const trendData = getLastSixMonthsData();
    const highestMonth = [...trendData].sort((a, b) => b.total - a.total)[0]?.label || "N/A";

    const barData = {
        labels: trendData.map((d) => d.label),
        datasets: [{
            label: "Monthly Expense Trend",
            data: trendData.map((d) => d.total),
            backgroundColor: "#6366F1",
            borderRadius: 8
        }]
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-smooth">
            {/* Header */}
            <nav className="sticky top-0 z-50 glass border-b px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="bg-primary-600 p-2 rounded-xl text-white">
                        <TrendingUp size={24} />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight font-display">TrackWise</h1>
                </div>

                <div className="flex items-center gap-4">
                    <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-red-500 hover:text-white transition-smooth font-medium border border-transparent"
                    >
                        <LogOut size={18} />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Panel: Inputs & Lists */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Stats Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass p-5 rounded-2xl flex flex-col gap-1 border-l-4 border-l-primary-600"
                        >
                            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Expenses</span>
                            <span className="text-2xl font-bold font-display">₹{totalExpense.toLocaleString()}</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass p-5 rounded-2xl flex flex-col gap-1 border-l-4 border-l-pink-500"
                        >
                            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Top Category</span>
                            <span className="text-2xl font-bold font-display">{topCategory}</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass p-5 rounded-2xl flex flex-col gap-1 border-l-4 border-l-amber-500"
                        >
                            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Avg. Spent</span>
                            <span className="text-2xl font-bold font-display">₹{averageExpense.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                        </motion.div>
                    </div>

                    {/* Form */}
                    <section className="glass p-8 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Plus className="text-primary-600" />
                            {editingId ? "Update Resource" : "Quick Entry"}
                        </h2>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Title</label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        placeholder="E.g. Groceries"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 rounded-xl px-4 py-3 outline-none transition-smooth"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Amount</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 flex items-center pointer-events-none font-bold">
                                        <IndianRupee size={16} />
                                    </div>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 rounded-xl pl-10 pr-4 py-3 outline-none transition-smooth"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Category</label>
                                <input
                                    type="text"
                                    placeholder="E.g. Food"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 rounded-xl px-4 py-3 outline-none transition-smooth"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Date</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                                        <Calendar size={16} />
                                    </div>
                                    <input
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-slate-800 rounded-xl pl-10 pr-4 py-3 outline-none transition-smooth"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2 flex gap-3 mt-4">
                                <button
                                    type="submit"
                                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition-smooth shadow-lg shadow-primary-600/20 active:scale-95 flex items-center justify-center gap-2"
                                >
                                    {editingId ? <Edit2 size={18} /> : <Plus size={18} />}
                                    {editingId ? "Save Changes" : "Track Expense"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={cancelEdit}
                                        className="px-6 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-bold rounded-xl transition-smooth"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </section>

                    {/* Expense List */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <h3 className="text-xl font-bold">Recent Activity</h3>

                            <div className="flex items-center gap-2">
                                <div className="bg-slate-200 dark:bg-slate-800 rounded-lg p-1 flex gap-1">
                                    <select
                                        value={selectedMonth}
                                        onChange={(e) => setSelectedMonth(e.target.value)}
                                        className="bg-transparent text-sm font-medium outline-none px-2 py-1"
                                    >
                                        <option value="">Month</option>
                                        <option value="01">Jan</option><option value="02">Feb</option><option value="03">Mar</option>
                                        <option value="04">Apr</option><option value="05">May</option><option value="06">Jun</option>
                                        <option value="07">Jul</option><option value="08">Aug</option><option value="09">Sep</option>
                                        <option value="10">Oct</option><option value="11">Nov</option><option value="12">Dec</option>
                                    </select>
                                    <select
                                        value={selectedYear}
                                        onChange={(e) => setSelectedYear(e.target.value)}
                                        className="bg-transparent text-sm font-medium outline-none px-2 py-1"
                                    >
                                        <option value="">Year</option>
                                        {years.map((year) => <option key={year} value={year}>{year}</option>)}
                                    </select>
                                </div>
                                {(selectedMonth || selectedYear) && (
                                    <button
                                        onClick={() => { setSelectedMonth(""); setSelectedYear(""); }}
                                        className="p-1 px-2 border rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <AnimatePresence>
                                {filteredExpenses.length === 0 ? (
                                    <div className="text-center py-12 text-slate-400">
                                        <PieIcon size={48} className="mx-auto mb-4 opacity-20" />
                                        <p>No expenses found for this period.</p>
                                    </div>
                                ) : (
                                    filteredExpenses.map((expense) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                            key={expense.id}
                                            className="group glass p-4 rounded-2xl flex items-center justify-between hover:border-primary-500/50 hover:shadow-md transition-smooth"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 p-3 rounded-xl group-hover:scale-110 transition-smooth">
                                                    <Calendar size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-bold">{expense.title}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 uppercase tracking-tighter font-semibold">
                                                        {expense.category} <span className="text-slate-300">•</span> {expense.date}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-4">
                                                <span className="text-lg font-bold">₹{expense.amount.toLocaleString()}</span>
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                                                    <button
                                                        onClick={() => editExpense(expense)}
                                                        className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-smooth"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => deleteExpense(expense.id)}
                                                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-smooth"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                                <ChevronRight className="text-slate-300 group-hover:text-primary-500" size={18} />
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </AnimatePresence>
                        </div>
                    </section>
                </div>

                {/* Right Panel: Analytics */}
                <aside className="space-y-8">
                    <section className="glass p-6 rounded-3xl shadow-sm">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <PieIcon className="text-pink-500" size={20} />
                            Category Insights
                        </h3>

                        {Object.keys(categorySummary).length > 0 ? (
                            <div className="space-y-6">
                                <div className="max-w-[200px] mx-auto">
                                    <Pie data={pieData} options={{ plugins: { legend: { display: false } } }} />
                                </div>

                                <div className="space-y-2">
                                    {Object.entries(categorySummary).map(([cat, val], idx) => (
                                        <div key={cat} className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pieData.datasets[0].backgroundColor[idx % 6] }}></div>
                                                <span className="font-medium text-slate-500 dark:text-slate-400">{cat}</span>
                                            </div>
                                            <span className="font-bold">₹{val.toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8 text-slate-400 text-sm">Add expenses to see breakdown.</div>
                        )}
                    </section>

                    <section className="glass p-6 rounded-3xl shadow-sm">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <TrendingUp className="text-primary-600" size={20} />
                            Spending Trend
                        </h3>
                        <div className="h-[200px]">
                            <Bar data={barData} options={{
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    y: { display: false },
                                    x: { grid: { display: false }, border: { display: false } }
                                }
                            }} />
                        </div>
                        <div className="mt-4 p-4 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center gap-3">
                            <div className="bg-white dark:bg-slate-800 p-2 rounded-lg text-primary-600">
                                <TrendingUp size={16} />
                            </div>
                            <div className="text-xs">
                                <p className="font-bold text-primary-900 dark:text-primary-100">Smart Observation</p>
                                <p className="text-primary-700 dark:text-primary-300">Highest spending: <span className="font-bold">{highestMonth}</span></p>
                            </div>
                        </div>
                    </section>
                </aside>

            </main>
        </div>
    );
}
