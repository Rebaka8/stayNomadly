import { motion } from 'framer-motion';
import { Bell, Settings } from 'lucide-react';

export default function Notifications() {
    return (
        <div className="min-h-screen bg-sand pt-32 pb-24 font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Notifications</h1>
                        <p className="text-slate-500 text-lg">Stay updated on your trips and account activity.</p>
                    </div>
                    <button className="text-slate-600 hover:text-slate-900 flex items-center gap-2 font-bold px-4 py-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <Settings className="w-5 h-5" /> Settings
                    </button>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-3xl p-16 text-center border border-white/50 max-w-3xl mx-auto shadow-sm"
                >
                    <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Bell className="w-12 h-12 text-amber-400" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">No new notifications</h3>
                    <p className="text-slate-500 text-lg">You're all caught up! We'll notify you when there's an update on your bookings or account.</p>
                </motion.div>
            </div>
        </div>
    );
}
