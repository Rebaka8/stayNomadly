import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Users, Map, Star, AlertTriangle, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
    const [approvals, setApprovals] = useState([
        { id: 1, name: 'Alpine Retreat Request', host: 'Michael T.', location: 'Swiss Alps', img: 'https://images.unsplash.com/photo-1518733057094-95b53143d2a7?w=200&h=200&fit=crop' },
        { id: 2, name: 'Oceanview Cabana', host: 'Sarah J.', location: 'Bali, Indonesia', img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=200&h=200&fit=crop' },
        { id: 3, name: 'Urban Loft Setup', host: 'David K.', location: 'New York City', img: 'https://images.unsplash.com/photo-1541194577687-8c63bf9e7ee3?w=200&h=200&fit=crop' }
    ]);

    const handleAction = (id: number) => {
        setApprovals(prev => prev.filter(app => app.id !== id));
    };
    const stats = [
        { label: 'Total Users', value: '12,450', icon: Users, trend: '+12%' },
        { label: 'Pending Approvals', value: '45', icon: AlertTriangle, trend: 'Needs Action' },
        { label: 'Active Homestays', value: '3,200', icon: Map, trend: '+5%' },
        { label: 'Avg Rating', value: '4.8', icon: Star, trend: 'Stable' },
    ];

    return (
        <div className="min-h-screen bg-sand pt-28 pb-24 font-sans selection:bg-rose-500/30">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-rose-500 p-2 rounded-xl">
                                <ShieldCheck className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-4xl font-display font-bold text-slate-900">Admin Console</h1>
                        </div>
                        <p className="text-slate-500 pl-14">System overview and platform management.</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-black/5"
                    >
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                            <img src="https://ui-avatars.com/api/?name=Admin+R&background=f43f5e&color=fff" className="w-full h-full rounded-full" alt="Admin" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900">rebakameda@gmail.com</p>
                            <p className="text-xs text-rose-500 font-semibold uppercase tracking-wider">Super Admin</p>
                        </div>
                    </motion.div>
                </div>

                {/* Global KPIs */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * idx }}
                            className="glass p-6 rounded-3xl shadow-sm border border-white/50 relative overflow-hidden group"
                        >
                            <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br from-rose-500/10 to-orange-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className="p-3 bg-white rounded-2xl shadow-sm">
                                    <stat.icon className="w-6 h-6 text-slate-700" />
                                </div>
                                <span className={cn(
                                    "text-xs font-bold px-3 py-1 rounded-full",
                                    stat.trend.includes('+') ? "bg-emerald-100 text-emerald-700" :
                                        stat.trend.includes('Action') ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-600"
                                )}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="relative z-10">
                                <div className="text-3xl font-display font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm font-semibold text-slate-500">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Content Areas */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column (Approvals & Maps) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Global Pulse Map */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-slate-900 p-8 rounded-3xl shadow-2xl relative overflow-hidden"
                        >
                            <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
                                <Map className="w-5 h-5 text-ocean" /> Global Pulse Map
                            </h2>
                            <div className="w-full h-[300px] border border-white/10 rounded-2xl relative skew-morphism bg-slate-800 overflow-hidden">
                                {/* SVG Grid Background */}
                                <svg width="100%" height="100%" className="absolute inset-0 opacity-20">
                                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
                                    </pattern>
                                    <rect width="100%" height="100%" fill="url(#grid)" />
                                </svg>

                                {/* Pulsing Data Points */}
                                {[
                                    { t: '20%', l: '30%', c: 'bg-emerald-400', d: 0 },
                                    { t: '50%', l: '20%', c: 'bg-emerald-400', d: 0.5 },
                                    { t: '40%', l: '60%', c: 'bg-sunset', d: 1 },
                                    { t: '30%', l: '70%', c: 'bg-sunset', d: 0.2 },
                                    { t: '70%', l: '80%', c: 'bg-emerald-400', d: 0.8 },
                                ].map((point, i) => (
                                    <div key={i} className="absolute" style={{ top: point.t, left: point.l }}>
                                        <motion.div
                                            animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: point.d }}
                                            className={cn("w-3 h-3 rounded-full absolute -ml-1.5 -mt-1.5", point.c)}
                                        />
                                        <div className={cn("w-1.5 h-1.5 rounded-full absolute -ml-[3px] -mt-[3px]", point.c)} />
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Action Required (Swipeable Queue) */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass p-8 rounded-3xl shadow-sm border border-white/50"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-slate-900">Verification Queue</h2>
                                <span className="text-xs font-bold text-rose-500 bg-rose-50 px-3 py-1 rounded-full">{approvals.length} Pending</span>
                            </div>

                            <div className="space-y-4 overflow-hidden">
                                <AnimatePresence>
                                    {approvals.length === 0 ? (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
                                            <p className="text-slate-500 font-medium">Queue is empty. Great job!</p>
                                        </motion.div>
                                    ) : (
                                        approvals.map((item) => (
                                            <motion.div
                                                layout
                                                key={item.id}
                                                initial={{ opacity: 0, x: -50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/60 hover:bg-white rounded-2xl transition-colors gap-4 border border-slate-100 group cursor-pointer relative overflow-hidden"
                                            >
                                                {/* Swipe hint gradient */}
                                                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-emerald-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                                                <div className="flex items-center gap-4 relative z-10">
                                                    <div className="w-16 h-16 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                                                        <img src={item.img} className="w-full h-full object-cover" alt="Property" />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-bold text-slate-900">{item.name}</h3>
                                                        <p className="text-sm text-slate-500">Host: {item.host} • {item.location}</p>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end gap-2 shrink-0 relative z-10 w-full sm:w-auto">
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                                        onClick={() => handleAction(item.id)}
                                                        className="w-12 h-12 flex items-center justify-center bg-white border border-rose-100 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-colors shadow-sm"
                                                    >
                                                        <XCircle className="w-6 h-6" />
                                                    </motion.button>
                                                    <motion.button
                                                        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                                        onClick={() => handleAction(item.id)}
                                                        className="w-12 h-12 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl transition-colors shadow-sm border border-emerald-100"
                                                    >
                                                        <CheckCircle className="w-6 h-6" />
                                                    </motion.button>
                                                </div>
                                            </motion.div>
                                        ))
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8 flex flex-col">

                        {/* Platform Health Circular Gauges */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white p-8 rounded-3xl shadow-[0_4px_20px_#00000008] border border-slate-100"
                        >
                            <h2 className="text-xl font-bold text-slate-900 mb-6">Platform Health</h2>
                            <div className="flex flex-col gap-6">
                                {[
                                    { label: 'Booking Success Rate', val: 92, color: '#10b981' },
                                    { label: 'Host Response Rate', val: 88, color: '#f59e0b' },
                                ].map((gauge, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-16 h-16 relative">
                                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                                                <motion.circle
                                                    cx="50" cy="50" r="40" fill="transparent"
                                                    stroke={gauge.color} strokeWidth="12" strokeDasharray="251.2"
                                                    initial={{ strokeDashoffset: 251.2 }}
                                                    whileInView={{ strokeDashoffset: 251.2 - ((gauge.val / 100) * 251.2) }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center font-bold text-sm text-slate-700">
                                                {gauge.val}%
                                            </div>
                                        </div>
                                        <div className="text-sm font-semibold text-slate-600 truncate">{gauge.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Quick Stats / System Log */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl overflow-hidden relative flex-1"
                        >
                            <div className="absolute -right-20 -top-20 w-64 h-64 bg-ocean/20 rounded-full blur-[80px]" />
                            <div className="relative z-10">
                                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-ocean" />
                                    System Activity
                                </h2>

                                <div className="space-y-6">
                                    {[
                                        { time: '10 mins ago', log: 'New Host registered (ID: #4092)' },
                                        { time: '1 hr ago', log: 'Database backup completed successfully.' },
                                        { time: '3 hrs ago', log: 'Spike in searches for "Bali".' },
                                        { time: '5 hrs ago', log: 'Refund processed for Booking #093.' },
                                    ].map((log, idx) => (
                                        <div key={idx} className="flex gap-4">
                                            <div className="mt-1 flex-shrink-0">
                                                <div className="w-2 h-2 bg-ocean rounded-full shadow-[0_0_10px_#38bdf880]" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-300">{log.log}</p>
                                                <p className="text-xs text-slate-500 mt-1">{log.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </div>
    );
}
