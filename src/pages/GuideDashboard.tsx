import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Plus, MessagesSquare, Star, Navigation, Lock, Trophy, Eye } from 'lucide-react';

export default function GuideDashboard() {
    const [activeTab, setActiveTab] = useState('itineraries');

    return (
        <div className="min-h-screen bg-sand pt-28 pb-24 font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header with 3D Ranking Badge */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex-1"
                    >
                        <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">Guide Dashboard</h1>
                        <p className="text-slate-500 text-lg">Manage your localized itineraries and connect with tourists.</p>
                    </motion.div>

                    {/* 3D Rotating Guide Ranking Badge */}
                    <div className="flex items-center gap-6">
                        <motion.div
                            initial={{ rotateY: 90, opacity: 0 }}
                            animate={{ rotateY: 0, opacity: 1 }}
                            whileHover={{ rotateY: 180, scale: 1.05 }}
                            transition={{ duration: 1, type: "spring", stiffness: 100 }}
                            className="perspective-1000 w-24 h-24 shrink-0 cursor-pointer"
                        >
                            <div className="relative w-full h-full preserve-3d">
                                {/* Front of Badge */}
                                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-amber-200 to-amber-500 rounded-full shadow-2xl flex items-center justify-center border-4 border-white">
                                    <Trophy className="w-10 h-10 text-white" />
                                </div>
                                {/* Back of Badge */}
                                <div className="absolute inset-0 backface-hidden bg-slate-900 rounded-full shadow-2xl flex flex-col items-center justify-center border-4 border-white transform rotate-y-180">
                                    <span className="text-white font-bold text-xl">#1</span>
                                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">Local Guide</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.button
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-slate-900 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-fit"
                        >
                            <Plus className="w-5 h-5" />
                            Create Itinerary
                        </motion.button>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="flex gap-8 border-b border-black/10 mb-8 overflow-x-auto no-scrollbar">
                    {['itineraries', 'messages', 'reviews'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-sm font-bold uppercase tracking-wider relative whitespace-nowrap ${activeTab === tab ? 'text-sunset' : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            {tab === 'itineraries' && <Navigation className="w-5 h-5 inline mr-2 -mt-1" />}
                            {tab === 'messages' && <MessagesSquare className="w-5 h-5 inline mr-2 -mt-1" />}
                            {tab === 'reviews' && <Star className="w-5 h-5 inline mr-2 -mt-1" />}
                            {tab}
                            {activeTab === tab && (
                                <motion.div layoutId="guide-tab" className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-sunset to-ocean rounded-t-full" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'itineraries' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2].map((item) => (
                                <div key={item} className="liquid-glass rounded-3xl p-6 border border-white/50 hover:shadow-lg transition-shadow group flex flex-col h-full cursor-pointer relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 z-0 pointer-events-none" />

                                    <div className="flex items-start justify-between mb-6 relative z-10">
                                        <div className="p-3 bg-white/60 rounded-2xl group-hover:bg-sunset/10 transition-colors">
                                            <Map className="w-6 h-6 text-sunset" />
                                        </div>
                                        <span className="bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-slate-700">Active</span>
                                    </div>
                                    <div className="relative z-10 flex-grow">
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Hidden Gems of Kyoto</h3>
                                        <p className="text-slate-500 text-sm mb-6">A curated 3-day guide to temples, local eateries, and serene bamboo forests unbothered by usual tourist crowds.</p>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-black/5 relative z-10">
                                        <div className="text-sm font-semibold text-slate-900">45 Bookings</div>
                                        <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
                                            <Star className="w-4 h-4 text-sunset fill-sunset" /> 4.9
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Top Secret Spot Card */}
                            <div className="rounded-3xl border border-rose-200 bg-rose-50/30 overflow-hidden group relative cursor-crosshair h-full flex flex-col">
                                {/* Background Image (Blurred by default) */}
                                <div className="absolute inset-0 z-0">
                                    <img src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80" alt="Secret Location" className="w-full h-full object-cover filter blur-xl group-hover:blur-0 transition-all duration-700 scale-110 group-hover:scale-100" />
                                    {/* Overlay to ensure text readability when returning to blur */}
                                    <div className="absolute inset-0 bg-rose-500/20 group-hover:bg-black/40 transition-colors duration-700" />
                                </div>

                                {/* Content Layer */}
                                <div className="relative z-10 p-6 flex flex-col h-full text-center items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center mb-4 border border-white/50 group-hover:scale-0 transition-transform duration-500">
                                        <Lock className="w-8 h-8 text-white drop-shadow-md" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white drop-shadow-lg mb-2 group-hover:-translate-y-4 group-hover:opacity-0 transition-all duration-500">Top Secret Spot</h3>
                                    <p className="text-white/90 text-sm font-medium drop-shadow-md group-hover:-translate-y-4 group-hover:opacity-0 transition-all duration-500 delay-75">Only revealed to premium tourists.</p>

                                    {/* Hidden Info Revealed on Hover */}
                                    <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300 flex flex-col items-center">
                                        <div className="bg-rose-500 text-white p-3 rounded-full mb-3 shadow-2xl animate-bounce">
                                            <Eye className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-2xl font-bold text-white drop-shadow-xl">The Alpine Whisper</h4>
                                        <p className="text-white/90 text-sm drop-shadow-md mt-2">A hidden hot spring only accessible via a 2-mile unmarked trail.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'messages' && (
                        <div className="glass rounded-3xl p-12 text-center border border-white/50">
                            <MessagesSquare className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">No new messages</h3>
                            <p className="text-slate-500">When tourists reach out about your itineraries, they will appear here.</p>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div className="glass rounded-3xl p-12 text-center border border-white/50">
                            <Star className="w-16 h-16 text-slate-300 mx-auto mb-4 flex" />
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">You have a stellar rating!</h3>
                            <p className="text-slate-500">Keep providing excellent local insights to maintain your status.</p>
                        </div>
                    )}
                </motion.div>

            </div>
        </div>
    );
}
