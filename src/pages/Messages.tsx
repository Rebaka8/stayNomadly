import { motion } from 'framer-motion';
import { MessageSquare, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Messages() {
    return (
        <div className="min-h-screen bg-sand pt-32 pb-24 font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Messages</h1>
                <p className="text-slate-500 text-lg mb-12">Communicate with hosts and local guides.</p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-3xl p-16 text-center border border-white/50 max-w-3xl mx-auto shadow-sm"
                >
                    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <MessageSquare className="w-12 h-12 text-blue-400" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">No messages yet</h3>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto text-lg">When you contact a host or guide about a trip or itinerary, your messages will show up here.</p>

                    <Link to="/">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 mx-auto"
                        >
                            <Search className="w-5 h-5" />
                            Explore destinations
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
