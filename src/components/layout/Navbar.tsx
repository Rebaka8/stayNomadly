import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Menu, X, UserCircle, Globe, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userDropdownOpen, setUserDropdownOpen] = useState(false);
    const [user, setUser] = useState<{ name: string, role: string, email?: string } | null>(null);

    const { scrollY } = useScroll();
    const location = useLocation();
    const navigate = useNavigate();

    const checkAuth = () => {
        const stored = localStorage.getItem('stayNomadlyUser');
        if (stored) {
            setUser(JSON.parse(stored));
        } else {
            setUser(null);
        }
    };

    useEffect(() => {
        checkAuth();
        window.addEventListener('authChange', checkAuth);
        return () => window.removeEventListener('authChange', checkAuth);
    }, []);

    const handleSignOut = () => {
        localStorage.removeItem('stayNomadlyUser');
        window.dispatchEvent(new Event('authChange'));
        navigate('/');
    };

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 10);
    });

    const isHome = location.pathname === '/';

    return (
        <motion.nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12',
                isScrolled || !isHome ? 'glass py-3' : 'bg-transparent py-5'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 z-50 relative group min-w-[150px]">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sunset to-ocean flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-md">
                        <MapPin className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-sunset to-ocean">
                        StayNomadly
                    </span>
                </Link>

                {/* Central Search Pill (Airbnb Style) - Hidden when logged out, or if on Home page (to avoid duplicate with Vibe bar) */}
                {user && (!isHome || isScrolled) && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="hidden md:flex items-center bg-white border border-gray-300 hover:shadow-md transition-shadow rounded-full p-2 pl-6 cursor-pointer"
                        whileHover={{ y: -1 }}
                    >
                        <span className="text-sm font-semibold text-slate-900 pr-5 border-r border-gray-300">Anywhere</span>
                        <span className="text-sm font-semibold text-slate-900 px-5 border-r border-gray-300">Any week</span>
                        <span className="text-sm text-slate-500 px-5">Add guests</span>
                        <div className="bg-gradient-to-r from-sunset to-ocean p-2 rounded-full text-white ml-1">
                            <Search className="w-4 h-4" />
                        </div>
                    </motion.div>
                )}

                {/* User Actions */}
                <div className="hidden md:flex items-center gap-2 min-w-[150px] justify-end relative">

                    {/* Persistent 'Become a Host' Button */}
                    <Link to="/host" className="text-sm font-semibold text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-full transition-colors mr-1">
                        Become a Host
                    </Link>

                    {/* Globe Icon */}
                    <button className="text-slate-900 hover:bg-slate-100 p-2 rounded-full transition-colors shrink-0 mr-1">
                        <Globe className="w-5 h-5" />
                    </button>

                    {/* User Widget */}
                    <div className="relative">
                        {user ? (
                            <>
                                <button
                                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                                    className="flex items-center gap-3 bg-white pl-3 pr-2 py-1.5 rounded-full hover:shadow-md transition-shadow border border-gray-300 cursor-pointer"
                                    title={user.email || user.name}
                                >
                                    <Menu className="w-4 h-4 text-slate-700" strokeWidth={2.5} />
                                    <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                                        {(user.email ? user.email.charAt(0) : user.name.charAt(0)).toUpperCase()}
                                    </div>
                                </button>

                                {/* Dropdown Menu */}
                                <AnimatePresence>
                                    {userDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute right-0 top-14 w-60 bg-white rounded-xl shadow-[0_8px_28px_rgba(0,0,0,0.1)] border border-gray-200 py-2 flex flex-col z-50 overflow-hidden"
                                        >
                                            {user.role === 'admin' && (
                                                <>
                                                    <Link to="/admin" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">System Logs</Link>
                                                    <Link to="/admin" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">User Management</Link>
                                                    <Link to="/admin" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Platform Settings</Link>
                                                </>
                                            )}
                                            {user.role === 'host' && (
                                                <>
                                                    <Link to="/host" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">My Listings</Link>
                                                    <Link to="/host" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Reservations</Link>
                                                    <Link to="/host" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Earnings Report</Link>
                                                </>
                                            )}
                                            {user.role === 'guide' && (
                                                <>
                                                    <Link to="/guide" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Itineraries</Link>
                                                    <Link to="/guide" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Tour Reviews</Link>
                                                    <Link to="/guide" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Messages</Link>
                                                </>
                                            )}
                                            {user.role === 'tourist' && (
                                                <>
                                                    <Link to="/messages" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Messages</Link>
                                                    <Link to="/notifications" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Notifications</Link>
                                                    <Link to="/trips" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Trips</Link>
                                                    <Link to="/wishlists" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors w-full">Wishlists</Link>
                                                </>
                                            )}
                                            <div className="h-px bg-black/5 my-2 w-full" />

                                            {/* Role-Specific Dashboard Link */}
                                            {user.role === 'admin' ? (
                                                <Link to="/admin" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors w-full">Admin Console</Link>
                                            ) : user.role === 'host' ? (
                                                <Link to="/host" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors w-full">Manage Listings</Link>
                                            ) : user.role === 'guide' ? (
                                                <Link to="/guide" onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors w-full">Guide Dashboard</Link>
                                            ) : null}

                                            <Link to={user.role === 'admin' ? '/admin' : user.role === 'host' ? '/host' : user.role === 'guide' ? '/guide' : '/'} onClick={() => setUserDropdownOpen(false)} className="block text-left px-5 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors w-full">Account</Link>
                                            <div className="h-px bg-black/5 my-2 w-full" />
                                            <button
                                                onClick={() => { handleSignOut(); setUserDropdownOpen(false); }}
                                                className="text-left px-5 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors w-full flex items-center justify-between group"
                                            >
                                                Log Out
                                                <LogOut className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-rose-500" />
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link to="/auth" className="text-sm font-semibold text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-full transition-colors hidden sm:block">
                                    Log in
                                </Link>
                                <Link to="/auth" className="bg-slate-900 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-slate-800 transition-colors">
                                    Sign up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="md:hidden z-50 p-2 glass rounded-full"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6 text-slate-800" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Search Bar (Only shown on mobile) */}
            <div className="md:hidden mt-4 w-full">
                <div className="bg-white border border-black/10 rounded-full p-3 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Search className="w-5 h-5 text-slate-900" />
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-900 leading-none">Anywhere</span>
                            <span className="text-[10px] text-slate-500">Any week • Add guests</span>
                        </div>
                    </div>
                    <div className="p-2 border border-black/10 rounded-full">
                        <Globe className="w-4 h-4 text-slate-900" />
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <motion.div
                initial={false}
                animate={{ opacity: mobileMenuOpen ? 1 : 0, pointerEvents: mobileMenuOpen ? 'auto' : 'none' }}
                className="fixed inset-0 bg-sand/95 backdrop-blur-xl z-40 flex flex-col justify-center items-center gap-8 md:hidden"
            >
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-display font-semibold hover:text-sunset transition-colors">Home</Link>
                <Link to="/host" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-display font-semibold hover:text-ocean transition-colors">Host Portal</Link>
                {user ? (
                    <button onClick={() => { handleSignOut(); setMobileMenuOpen(false); }} className="mt-8 bg-white border border-rose-200 text-rose-500 hover:bg-rose-50 px-8 py-4 rounded-full font-semibold shadow-lg text-lg flex items-center gap-2 skew-morphism transition-colors cursor-pointer">
                        <LogOut className="w-6 h-6" /> Sign Out
                    </button>
                ) : (
                    <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="mt-8 bg-gradient-to-r from-sunset to-ocean text-white px-8 py-4 rounded-full font-semibold shadow-lg text-lg flex items-center gap-2 skew-morphism">
                        <UserCircle className="w-6 h-6" /> Sign In / Sign Up
                    </Link>
                )}
            </motion.div>

            {/* Click outside listener for Dropdown */}
            {userDropdownOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setUserDropdownOpen(false)}
                />
            )}
        </motion.nav>
    );
}
