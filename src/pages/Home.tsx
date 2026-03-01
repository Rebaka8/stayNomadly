import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Coffee, Umbrella, Mountain, Waves, Trees, Tent, Castle, Wind, Flame, ChevronDown, Star, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import PropertyCard from '@/components/ui/PropertyCard';

// Dummy Data
const categories = [
    { icon: Map, label: 'Amazing views' },
    { icon: Umbrella, label: 'Beachfront' },
    { icon: Mountain, label: 'Cabins' },
    { icon: Waves, label: 'Amazing pools' },
    { icon: Castle, label: 'Castles' },
    { icon: Flame, label: 'Trending' },
    { icon: Trees, label: 'National parks' },
    { icon: Tent, label: 'Camping' },
    { icon: Coffee, label: 'Bed & breakfasts' },
    { icon: Wind, label: 'Windmills' }
];

const mockImages = [
    "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541194577687-8c63bf9e7ee3?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop"
];

const mockProperties = Array(16).fill(null).map((_, i) => ({
    id: i,
    images: [
        mockImages[i % 5],
        mockImages[(i + 1) % 5],
        mockImages[(i + 2) % 5]
    ],
    location: ['Swiss Alps', 'Bali, Indonesia', 'Joshua Tree, CA', 'Santorini, Greece', 'Kyoto, Japan'][i % 5],
    distance: `${(i * 123) % 400 + 50} kilometers away`,
    dates: 'Oct 12 - 17',
    price: `$${(i * 47) % 300 + 120}`,
    rating: 4.5 + (i % 5) * 0.1,
    isGuestFavorite: i % 3 === 0
}));

const faqs = [
    {
        question: "How do I book a stay with StayNomadly?",
        answer: "Simply use our intuitive search bar to find your ideal destination, select your dates, and click 'Reserve' on the property page. Our checkout process is fast and secure."
    },
    {
        question: "What is the cancellation policy?",
        answer: "Cancellation policies vary by host. You can view the specific policy on the property details page before booking. Many hosts offer free cancellation up to 48 hours before check-in."
    },
    {
        question: "How do I contact the host?",
        answer: "Once your booking is confirmed, you will receive the host's direct contact information. You can also message them anytime through your StayNomadly itinerary."
    },
    {
        question: "Are luxury amenities guaranteed?",
        answer: "Yes, all 'StayNomadly' branded properties are vetted for quality and luxury amenities. Look for the 'Guest Favorite' badge for our most highly-rated stays."
    }
];

export default function Home() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [user, setUser] = useState<{ name: string, role: string } | null>(null);
    const [greeting, setGreeting] = useState('');
    const [vibeExpanded, setVibeExpanded] = useState(false);

    // Tinder-style stack
    const [stackIndex, setStackIndex] = useState(0);

    useEffect(() => {
        const stored = localStorage.getItem('stayNomadlyUser');
        if (stored) setUser(JSON.parse(stored));

        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good morning');
        else if (hour < 18) setGreeting('Good afternoon');
        else setGreeting('Good evening');
    }, []);

    const isTourist = user?.role === 'tourist' || user?.role === 'admin';

    return (
        <div className="min-h-screen bg-sand text-slate-900 pb-24 relative overflow-hidden">

            {/* Ambient Background Glow (Removed for clean aesthetic) */}
            <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-slate-50 to-white pointer-events-none z-0" />

            {/* Hero Section (Only shown when NOT logged in) */}
            {!user && (
                <section className="relative pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto z-10">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="md:w-1/2 space-y-6"
                        >
                            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1]">
                                Discover <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunset to-ocean">
                                    extraordinary
                                </span>
                                <br /> stays.
                            </h1>
                            <p className="text-lg md:text-xl text-slate-600 max-w-md leading-relaxed">
                                Experience the world's most luxurious homestays and unique getaways, curated just for you.
                            </p>
                            <div className="pt-4 flex gap-4">
                                <Link to="/auth" className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 cursor-pointer flex items-center justify-center">
                                    Log in
                                </Link>
                                <Link to="/auth" className="glass text-slate-900 px-8 py-4 rounded-full font-bold shadow-md hover:shadow-lg transition-all hover:bg-white/40 cursor-pointer flex items-center justify-center">
                                    Register as User
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="md:w-1/2 relative"
                        >
                            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                                <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1200&auto=format&fit=crop" alt="Luxury Cabin" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                            </div>
                            {/* Decorative Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1, type: "spring", stiffness: 100 }}
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 z-20 flex items-center gap-4"
                            >
                                <div className="bg-gradient-to-br from-sunset to-ocean rounded-full p-2 text-white shadow-inner">
                                    <Star className="w-4 h-4 fill-white" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">Top Rated</p>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">10,000+ Stays</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Tourist Dashboard Widgets (Logged In) */}
            {isTourist && (
                <section className="relative px-6 md:px-12 max-w-7xl mx-auto z-30 pt-32 mb-20 space-y-12">

                    {/* Welcome Greeting */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                        <h2 className="text-4xl font-display font-bold text-slate-900">{greeting}, {user?.name.split(' ')[0]}</h2>
                        <p className="text-slate-500 mt-2">Where to next?</p>
                    </motion.div>

                    {/* The "Vibe" Search Bar */}
                    <div className="flex justify-center w-full">
                        <motion.div
                            layout
                            className={cn(
                                "bg-white border shadow-[0_8px_28px_rgba(0,0,0,0.08)] overflow-hidden cursor-pointer",
                                vibeExpanded ? "w-full max-w-4xl rounded-3xl p-6 border-gray-200" : "w-auto rounded-full p-2 pl-6 border-gray-300 hover:shadow-md transition-shadow"
                            )}
                            onClick={() => !vibeExpanded && setVibeExpanded(true)}
                        >
                            {vibeExpanded ? (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4 relative">
                                    <button onClick={(e) => { e.stopPropagation(); setVibeExpanded(false) }} className="absolute -top-2 -right-2 p-2 glass rounded-full hover:bg-rose-50 hover:text-rose-500 transition-colors z-10">
                                        <X className="w-5 h-5" />
                                    </button>
                                    <h3 className="font-bold text-xl text-slate-900 mb-2">Find your vibe</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="bg-slate-50 p-4 rounded-xl border border-black/5 hover:border-sunset/30 transition-colors">
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Destination</p>
                                            <input type="text" placeholder="Search destinations" className="bg-transparent w-full outline-none font-semibold text-slate-900" />
                                        </div>
                                        <div className="bg-slate-50 p-4 rounded-xl border border-black/5 hover:border-sunset/30 transition-colors">
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Dates</p>
                                            <input type="text" placeholder="Add dates" className="bg-transparent w-full outline-none font-semibold text-slate-900" />
                                        </div>
                                        <div className="bg-slate-50 p-4 rounded-xl border border-black/5 hover:border-sunset/30 transition-colors flex justify-between items-center">
                                            <div>
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Guests</p>
                                                <input type="text" placeholder="Add guests" className="bg-transparent w-full outline-none font-semibold text-slate-900" />
                                            </div>
                                            <button className="bg-gradient-to-br from-sunset to-ocean p-4 rounded-xl text-white shadow-lg hover:scale-105 transition-transform">
                                                <Search className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div layout className="flex items-center">
                                    <span className="text-sm font-semibold text-slate-900 pr-5 border-r border-gray-300">Anywhere</span>
                                    <span className="text-sm font-semibold text-slate-900 px-5 border-r border-gray-300">Any week</span>
                                    <span className="text-sm text-slate-500 px-5">Add guests</span>
                                    <div className="bg-gradient-to-r from-sunset to-ocean p-2 hover:opacity-90 transition-opacity rounded-full text-white ml-1">
                                        <Search className="w-4 h-4" />
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>


                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
                        {/* Recommendation "Stack" (Clean Card Deck) */}
                        <div className="space-y-6">
                            <h3 className="font-bold text-2xl text-slate-900 flex items-center gap-2">
                                <Flame className="w-6 h-6 text-sunset" /> Handpicked for you
                            </h3>
                            <div className="relative h-[420px] w-full">
                                <AnimatePresence mode="popLayout">
                                    {mockProperties.slice(stackIndex, stackIndex + 3).map((prop, idx) => (
                                        <motion.div
                                            key={prop.id}
                                            initial={idx === 0 ? { opacity: 0, scale: 0.95, y: 20 } : false}
                                            animate={{
                                                scale: 1 - (idx * 0.04),
                                                y: idx * 16,
                                                zIndex: 3 - idx,
                                                opacity: 1 - (idx * 0.15)
                                            }}
                                            exit={{ opacity: 0, x: -100, scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                            className="absolute top-0 left-0 w-full h-[380px] bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100"
                                        >
                                            <img src={prop.images[0]} className="w-full h-[220px] object-cover" alt="Property" />
                                            <div className="p-6">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-bold text-lg text-slate-900">{prop.location}</h4>
                                                        <p className="text-slate-500">{prop.distance}</p>
                                                    </div>
                                                    <div className="flex items-center gap-1 font-semibold">
                                                        <Star className="w-4 h-4 fill-slate-900" /> {prop.rating}
                                                    </div>
                                                </div>
                                                <div className="mt-4 flex justify-between items-center">
                                                    <span className="font-bold text-lg">{prop.price} <span className="text-sm font-normal text-slate-500">night</span></span>
                                                    {idx === 0 && (
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); setStackIndex(s => (s + 1) % mockProperties.length) }}
                                                            className="bg-slate-100 text-slate-900 px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-200 transition-colors"
                                                        >
                                                            Skip
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Nearby "Magic" Map */}
                        <div className="space-y-6">
                            <h3 className="font-bold text-2xl text-slate-900 flex items-center gap-2">
                                <Map className="w-6 h-6 text-ocean" /> Explore Nearby
                            </h3>
                            <div className="w-full h-[420px] rounded-2xl overflow-hidden relative border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.08)] group cursor-crosshair">
                                {/* Mock Map Background (CSS Pattern) */}
                                <div className="absolute inset-0 bg-[#F8F9FA] z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")', opacity: 0.6 }}></div>

                                {/* Map UI Overlay */}
                                <div className="absolute inset-0 z-10 flex flex-col justify-between p-6">
                                    <div className="flex justify-between">
                                        <div className="bg-white px-5 py-2.5 rounded-full shadow-md border border-gray-100">
                                            <span className="font-semibold text-sm text-slate-900">New York City</span>
                                        </div>
                                    </div>

                                    {/* Glowing Magic Pins */}
                                    <div className="relative w-full h-full">
                                        {[
                                            { top: '30%', left: '20%', price: '$120' },
                                            { top: '60%', left: '50%', price: '$250' },
                                            { top: '40%', left: '70%', price: '$180' }
                                        ].map((pin, i) => (
                                            <motion.div
                                                key={i}
                                                className="absolute"
                                                style={{ top: pin.top, left: pin.left }}
                                                whileHover={{ scale: 1.1, zIndex: 10 }}
                                            >
                                                <div className="bg-white px-3 py-1.5 rounded-full shadow-lg font-bold text-sm relative group-hover:bg-slate-900 group-hover:text-white transition-colors">
                                                    {pin.price}
                                                    {/* Glow effect on hover */}
                                                    <div className="absolute inset-0 bg-ocean rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity -z-10" />
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </section>
            )}

            {/* Horizontal Category Bar */}
            <div className="sticky top-20 z-40 bg-sand/90 backdrop-blur-xl border-b border-black/5 mb-10 shadow-sm transition-all">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-4">
                    <div className="flex overflow-x-auto no-scrollbar gap-8 items-center pb-2">
                        {categories.map((cat, idx) => (
                            <motion.button
                                key={idx}
                                whileHover={{ scale: 1.05, color: 'var(--color-sunset)' }}
                                whileTap={{ scale: 0.95 }}
                                className="flex flex-col items-center gap-2 min-w-max text-slate-500 hover:text-slate-900 transition-colors group relative border-b-2 border-transparent hover:border-sunset pb-2 cursor-pointer"
                            >
                                <cat.icon className="w-6 h-6 opacity-70 group-hover:opacity-100 transition-opacity" />
                                <span className="text-xs font-semibold">{cat.label}</span>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Dense Property Grid */}
            <main className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                    {mockProperties.map((prop) => (
                        <PropertyCard
                            key={prop.id}
                            images={prop.images}
                            location={prop.location}
                            distance={prop.distance}
                            dates={prop.dates}
                            price={prop.price}
                            rating={prop.rating}
                            isGuestFavorite={prop.isGuestFavorite}
                        />
                    ))}
                </div>

                {/* Load More Mock */}
                <div className="mt-16 text-center">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Continue exploring</h3>
                    <button className="glass font-bold px-8 py-4 rounded-xl text-slate-900 hover:bg-white/40 transition-colors shadow-lg shadow-sunset/10 border border-sunset/20 text-lg cursor-pointer">
                        Show more
                    </button>
                </div>
            </main>

            {/* FAQ Section */}
            <section className="max-w-3xl mx-auto px-6 md:px-12 mt-32 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                    <p className="text-slate-500 text-lg">Everything you need to know about booking with StayNomadly.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="glass rounded-2xl overflow-hidden border border-black/5 hover:border-sunset/30 transition-colors"
                        >
                            <button
                                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer group"
                            >
                                <span className="font-semibold text-lg text-slate-900 group-hover:text-sunset transition-colors">{faq.question}</span>
                                <motion.div
                                    animate={{ rotate: openFaq === idx ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white rounded-full p-1"
                                >
                                    <ChevronDown className="w-5 h-5 text-slate-500" />
                                </motion.div>
                            </button>
                            <AnimatePresence>
                                {openFaq === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed border-t border-black/5">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
