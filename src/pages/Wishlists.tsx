import { motion } from 'framer-motion';
import { Heart, Plus } from 'lucide-react';

export default function Wishlists() {
    return (
        <div className="min-h-screen bg-sand pt-32 pb-24 font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Wishlists</h1>
                <p className="text-slate-500 text-lg mb-12">Keep track of the places you'd love to visit.</p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-3xl p-16 text-center border border-white/50 max-w-3xl mx-auto shadow-sm"
                >
                    <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Heart className="w-12 h-12 text-rose-400" />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">No wishlists yet</h3>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto text-lg">As you search, click the heart icon on any property to save it to a wishlist.</p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2 mx-auto"
                    >
                        <Plus className="w-5 h-5" />
                        Create new wishlist
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
}
