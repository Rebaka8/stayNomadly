import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Share, Heart, MapPin, Search, ChevronLeft } from 'lucide-react';

export default function PropertyDetails() {
    const { id } = useParams();

    // Mock data for the room
    const images = [
        `https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=1600&auto=format&fit=crop`,
        `https://images.unsplash.com/photo-1518733057094-95b5ee1404c3?q=80&w=800&auto=format&fit=crop`,
        `https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop`,
        `https://images.unsplash.com/photo-1541194577687-8c6adf1e8d12?q=80&w=800&auto=format&fit=crop`,
        `https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop`
    ];

    return (
        <div className="min-h-screen bg-sand pt-24 pb-24 font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center gap-2 text-slate-500 mb-6 font-medium text-sm">
                    <Link to="/" className="hover:text-sunset transition-colors flex items-center gap-1">
                        <ChevronLeft className="w-4 h-4" /> Home
                    </Link>
                </div>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-2">
                            Luxurious Alpine Cabin Retreat (Listing #{id})
                        </h1>
                        <div className="flex items-center gap-4 text-sm font-semibold text-slate-700">
                            <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-slate-900" /> 4.98</span>
                            <span className="underline cursor-pointer">128 reviews</span>
                            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Swiss Alps</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 hover:bg-slate-100 px-3 py-2 rounded-lg font-semibold transition-colors text-slate-900">
                            <Share className="w-4 h-4" /> Share
                        </button>
                        <button className="flex items-center gap-2 hover:bg-slate-100 px-3 py-2 rounded-lg font-semibold transition-colors text-slate-900">
                            <Heart className="w-4 h-4" /> Save
                        </button>
                    </div>
                </div>

                {/* Image Grid (Airbnb Style Masonry Layout) */}
                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 h-[50vh] min-h-[400px] mb-12 rounded-2xl overflow-hidden mt-6">
                    <div className="md:col-span-2 md:row-span-2 h-full cursor-pointer overflow-hidden group">
                        <img src={images[0]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 brightness-95 hover:brightness-100" alt="Main Room" />
                    </div>
                    <div className="hidden md:block h-full cursor-pointer overflow-hidden group">
                        <img src={images[1]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 brightness-95 hover:brightness-100" alt="Room detail" />
                    </div>
                    <div className="hidden md:block h-full cursor-pointer overflow-hidden group">
                        <img src={images[2]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 brightness-95 hover:brightness-100" alt="Room detail" />
                    </div>
                    <div className="hidden md:block h-full cursor-pointer overflow-hidden group">
                        <img src={images[3]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 brightness-95 hover:brightness-100" alt="Room detail" />
                    </div>
                    <div className="hidden md:block h-full cursor-pointer overflow-hidden group">
                        <img src={images[4]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 brightness-95 hover:brightness-100" alt="Room detail" />
                    </div>
                </div>

                {/* Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="col-span-1 lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between pb-6 border-b border-black/10">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-1">Hosted by Sarah</h2>
                                <p className="text-slate-500">Superhost · 4 years hosting</p>
                            </div>
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sunset to-ocean p-[2px] shadow-sm">
                                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white">
                                    <img src="https://ui-avatars.com/api/?name=Sarah+Host&background=random" className="w-full h-full" alt="Host" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pb-6 border-b border-black/10">
                            <h3 className="text-xl font-bold text-slate-900">About this place</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Experience the ultimate luxury in this breathtaking alpine retreat. Nestled high in the snow-capped peaks, this cabin combines rustic charm with modern amenities. Wake up to panoramic mountain views and unwind in the private outdoor hot tub under the stars.
                            </p>
                            <button className="font-bold underline text-slate-900">Show more</button>
                        </div>

                        <div className="space-y-4 pb-6 border-b border-black/10">
                            <h3 className="text-xl font-bold text-slate-900">What this place offers</h3>
                            <div className="grid grid-cols-2 gap-4 text-slate-700">
                                <div className="flex items-center gap-3"><Search className="w-5 h-5 text-slate-400" /> Mountain view</div>
                                <div className="flex items-center gap-3"><Search className="w-5 h-5 text-slate-400" /> Private hot tub</div>
                                <div className="flex items-center gap-3"><Search className="w-5 h-5 text-slate-400" /> Fast Wifi</div>
                                <div className="flex items-center gap-3"><Search className="w-5 h-5 text-slate-400" /> Indoor fireplace</div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Sidebar Widget */}
                    <div className="col-span-1 relative">
                        <motion.div
                            className="sticky top-32 bg-white p-6 rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.12)] border border-gray-200"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-2xl font-bold text-slate-900">$250</span>
                                <span className="text-slate-600">night</span>
                            </div>

                            <div className="rounded-xl overflow-hidden border border-gray-300 mb-4 bg-white">
                                <div className="grid grid-cols-2 border-b border-gray-300">
                                    <div className="p-3 border-r border-gray-300">
                                        <div className="text-[10px] font-bold uppercase text-slate-800">Check-in</div>
                                        <div className="text-sm text-slate-600">10/12/2026</div>
                                    </div>
                                    <div className="p-3">
                                        <div className="text-[10px] font-bold uppercase text-slate-800">Checkout</div>
                                        <div className="text-sm text-slate-600">10/17/2026</div>
                                    </div>
                                </div>
                                <div className="p-3">
                                    <div className="text-[10px] font-bold uppercase text-slate-800">Guests</div>
                                    <div className="text-sm text-slate-600">2 guests</div>
                                </div>
                            </div>

                            <button className="w-full bg-[#E51D53] hover:bg-[#D41045] text-white font-bold py-4 rounded-xl transition-colors text-lg mb-4">
                                Reserve
                            </button>

                            <p className="text-center text-sm text-slate-500 mb-6 font-medium">You won't be charged yet</p>

                            <div className="space-y-3 text-slate-700 pb-4 border-b border-black/10">
                                <div className="flex justify-between">
                                    <span className="underline">$250 x 5 nights</span>
                                    <span>$1,250</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="underline">StayNomadly service fee</span>
                                    <span>$175</span>
                                </div>
                            </div>

                            <div className="flex justify-between pt-4 font-bold text-slate-900 text-lg">
                                <span>Total before taxes</span>
                                <span>$1,425</span>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </div>
    );
}
