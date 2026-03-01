import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart3, CalendarDays, Wallet,
    CheckCircle2, XCircle, Clock, ChevronRight,
    Settings, Home as HomeIcon, MessageSquare, Send
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    AreaChart, Area, XAxis, Tooltip, ResponsiveContainer
} from 'recharts';

const mockBookings = [
    { id: 1, guest: 'Emma Thompson', dates: 'Oct 15 - Oct 20', property: 'Alpine Cabin Retreat', status: 'pending', value: '$1,250', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { id: 2, guest: 'Michael Chen', dates: 'Nov 02 - Nov 05', property: 'Oceanfront Villa', status: 'pending', value: '$960', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
];

const earningsData = [
    { name: 'May', total: 1200 },
    { name: 'Jun', total: 2100 },
    { name: 'Jul', total: 1800 },
    { name: 'Aug', total: 3200 },
    { name: 'Sep', total: 2800 },
    { name: 'Oct', total: 4250 },
];

export default function HostPortal() {
    const [bookings, setBookings] = useState(mockBookings);
    const [user, setUser] = useState<{ name: string, role: string } | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem('stayNomadlyUser');
        if (stored) setUser(JSON.parse(stored));
    }, []);

    const handleApprove = (id: number) => {
        setBookings(prev => prev.filter(b => b.id !== id));
        // In a real app, this would make an API call and maybe show a toast
    };

    const handleDecline = (id: number) => {
        setBookings(prev => prev.filter(b => b.id !== id));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex pt-24 md:pt-28 pb-12 px-6 lg:px-12 max-w-screen-2xl mx-auto gap-8">
            {/* Sidebar Navigation */}
            <aside className="hidden lg:flex flex-col w-64 shrink-0">
                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_#0000000a] border border-slate-100 h-full">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sunset to-ocean p-[2px]">
                            <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white flex items-center justify-center font-bold text-slate-800 text-xl">
                                {user?.name ? user.name.charAt(0).toUpperCase() : 'H'}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">{user?.name || 'Sarah Jenkins'}</h3>
                            <p className="text-xs text-slate-500 font-medium">Superhost</p>
                        </div>
                    </div>

                    <nav className="space-y-2 flex-grow">
                        {[
                            { icon: BarChart3, label: 'Overview', active: true },
                            { icon: CalendarDays, label: 'Calendar', active: false },
                            { icon: HomeIcon, label: 'Listings', active: false },
                            { icon: MessageSquare, label: 'Messages', active: false, badge: '3' },
                            { icon: Wallet, label: 'Earnings', active: false },
                        ].map((item, idx) => (
                            <a
                                key={idx}
                                href="#"
                                className={cn(
                                    "flex items-center justify-between px-4 py-3 rounded-xl transition-all font-medium",
                                    item.active
                                        ? "bg-slate-900 text-white shadow-md shadow-slate-900/20"
                                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon className="w-5 h-5" />
                                    {item.label}
                                </div>
                                {item.badge && (
                                    <span className="bg-sunset text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </a>
                        ))}
                    </nav>

                    <div className="mt-auto pt-8">
                        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-800 rounded-xl transition-all font-medium">
                            <Settings className="w-5 h-5" />
                            Settings
                        </a>
                    </div>
                </div>
            </aside>

            {/* Main Dashboard Content */}
            <main className="flex-grow space-y-8 overflow-hidden">
                <header className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-slate-800 tracking-tight">Welcome back, {user?.name ? user.name.split(' ')[0] : 'Sarah'}</h1>
                        <p className="text-slate-500 mt-1 font-medium">Here's what's happening with your properties today.</p>
                    </div>
                    <button className="hidden md:flex items-center gap-2 bg-white text-slate-700 font-semibold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md border border-slate-200 transition-all">
                        Download Report <ChevronRight className="w-4 h-4" />
                    </button>
                </header>

                {/* Top KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: "Monthly Earnings", value: "$4,250", trend: "+12.5%", isPositive: true },
                        { title: "Occupancy Rate", value: "85%", trend: "+5.2%", isPositive: true },
                        { title: "Total Views", value: "1,240", trend: "-2.1%", isPositive: false }
                    ].map((kpi, idx) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            key={idx}
                            className="bg-white p-6 rounded-3xl shadow-[0_4px_20px_#00000008] border border-slate-100 relative overflow-hidden group"
                        >
                            {/* Hover gradient effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-sunset/5 to-ocean/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <h4 className="text-slate-500 font-medium mb-2">{kpi.title}</h4>
                            <div className="flex items-baseline justify-between">
                                <span className="text-3xl font-bold text-slate-800">{kpi.value}</span>
                                <span className={cn(
                                    "text-sm font-bold flex items-center",
                                    kpi.isPositive ? "text-emerald-500" : "text-rose-500"
                                )}>
                                    {kpi.trend}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Booking Approvals & Chart Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Action-Required Bookings */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-sunset" /> Requires Approval
                        </h2>

                        <div className="space-y-4">
                            <AnimatePresence>
                                {bookings.length === 0 ? (
                                    <motion.div
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                        className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm"
                                    >
                                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-800">You're all caught up!</h3>
                                        <p className="text-slate-500">No pending booking requests at the moment.</p>
                                    </motion.div>
                                ) : (
                                    bookings.map((booking) => (
                                        <motion.div
                                            key={booking.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9, x: -50 }}
                                            transition={{ duration: 0.3 }}
                                            className="bg-white p-6 rounded-3xl shadow-[0_4px_20px_#00000008] border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 group"
                                        >
                                            <div className="flex items-start gap-4">
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-2 border-white shadow-md relative group overflow-visible"
                                                >
                                                    <img src={booking.image} alt={booking.guest} className="w-full h-full rounded-full object-cover" />
                                                    {/* Glass Shatter Effect Simulation on Hover */}
                                                    <div className="absolute inset-0 rounded-full border border-white/50 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500 pointer-events-none" />
                                                    <div className="absolute inset-0 rounded-full border border-white/30 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none delay-75" />
                                                </motion.div>
                                                <div>
                                                    <h4 className="font-bold text-slate-800 text-lg">{booking.guest}</h4>
                                                    <p className="text-slate-500 text-sm mb-1">{booking.property}</p>
                                                    <div className="flex items-center gap-3 text-xs font-semibold">
                                                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{booking.dates}</span>
                                                        <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{booking.value}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Micro-interaction Action Buttons */}
                                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => handleDecline(booking.id)}
                                                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 px-4 py-2.5 rounded-xl font-bold transition-colors"
                                                >
                                                    <XCircle className="w-5 h-5" /> Decline
                                                </motion.button>
                                                <motion.button
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => handleApprove(booking.id)}
                                                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white shadow-lg shadow-emerald-500/30 px-6 py-2.5 rounded-xl font-bold hover:shadow-emerald-500/50 transition-shadow"
                                                >
                                                    <CheckCircle2 className="w-5 h-5" /> Approve
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Earnings Glass-Graph & House Health Meter */}
                    <div className="space-y-8 flex flex-col">

                        {/* Area Chart Container */}
                        <div className="flex-1 bg-white rounded-3xl p-6 shadow-[0_4px_20px_#00000008] border border-slate-100 flex flex-col relative overflow-hidden group">
                            {/* Decorative glow */}
                            <div className="absolute -inset-4 bg-gradient-to-tr from-sunset/5 to-ocean/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-1000 -z-10" />

                            <div className="flex justify-between items-center mb-6 relative z-10">
                                <h2 className="text-xl font-bold text-slate-800">Booking Trends</h2>
                                <button className="text-xs font-bold text-ocean hover:text-sunset transition-colors">Detailed View</button>
                            </div>

                            <div className="flex-grow w-full h-[200px] relative z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={earningsData}>
                                        <defs>
                                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                                            itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="total"
                                            stroke="#f43f5e"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorTotal)"
                                            animationDuration={2000}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* House Health Meter */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-slate-900 rounded-3xl p-6 shadow-xl relative overflow-hidden flex items-center justify-between"
                        >
                            <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl" />
                            <div className="relative z-10">
                                <h3 className="text-lg font-bold text-white mb-1">House Health</h3>
                                <p className="text-sm font-medium text-slate-400">Excellent Condition</p>
                            </div>
                            <div className="relative w-20 h-20 z-10">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#334155" strokeWidth="8" />
                                    <motion.circle
                                        cx="50" cy="50" r="40" fill="transparent"
                                        stroke="#10b981" strokeWidth="8" strokeDasharray="251.2"
                                        initial={{ strokeDashoffset: 251.2 }}
                                        animate={{ strokeDashoffset: 251.2 - (0.95 * 251.2) }}
                                        transition={{ duration: 2, ease: "easeOut" }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center flex-col">
                                    <span className="text-white font-bold text-xl">95%</span>
                                </div>
                            </div>
                        </motion.div>

                    </div>

                </div>
            </main>

            {/* Live Chat FAB */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
                className="fixed bottom-8 right-8 z-50 flex items-end gap-4"
            >
                {/* Chat Preview Bubble */}
                <div className="bg-white/90 backdrop-blur-md border border-white p-4 rounded-2xl shadow-xl skew-morphism w-64">
                    <div className="flex gap-3 mb-2">
                        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop" className="w-8 h-8 rounded-full" alt="Guest" />
                        <div>
                            <p className="text-xs font-bold text-slate-800">Emma (Checking in)</p>
                            <p className="text-[10px] text-slate-500">"Hi, is there parking available?"</p>
                        </div>
                    </div>
                    <div className="flex relative">
                        <input type="text" placeholder="Reply quickly..." className="w-full bg-slate-100 text-xs px-3 py-2 rounded-full outline-none pr-8" />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 text-sunset cursor-pointer">
                            <Send className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                {/* FAB Icon */}
                <button className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform cursor-pointer group">
                    <MessageSquare className="w-6 h-6 group-hover:scale-95 transition-transform" />
                    {/* Unread indicator */}
                    <div className="absolute top-0 right-0 w-4 h-4 bg-rose-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold">1</div>
                </button>
            </motion.div>
        </div>
    );
}
