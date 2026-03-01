
import { MapPin, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="relative bg-slate-900 pt-20 pb-10 overflow-hidden text-slate-300 border-t border-white/10">
            {/* Decorative Blur */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sunset/20 blur-[120px] rounded-full pointer-events-none opacity-50" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sunset to-ocean flex items-center justify-center">
                                <MapPin className="text-white w-5 h-5" />
                            </div>
                            <span className="text-2xl font-display font-bold text-white tracking-wide">
                                StayNomadly
                            </span>
                        </Link>
                        <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                            Discover extraordinary homestays and unique local experiences. Connect with passionate hosts and local guides for your next grand adventure.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-sunset transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-ocean transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-ocean-light transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Explore</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="hover:text-sunset transition-colors">Destinations</Link></li>
                            <li><Link to="/" className="hover:text-sunset transition-colors">Experiences</Link></li>
                            <li><Link to="/" className="hover:text-sunset transition-colors">Travel Guides</Link></li>
                            <li><Link to="/" className="hover:text-sunset transition-colors">Trust & Safety</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Hosting</h4>
                        <ul className="space-y-4">
                            <li><Link to="/host" className="hover:text-ocean transition-colors">StayNomadly your home</Link></li>
                            <li><Link to="/host" className="hover:text-ocean transition-colors">Host an experience</Link></li>
                            <li><Link to="/host" className="hover:text-ocean transition-colors">Community forum</Link></li>
                            <li><Link to="/host" className="hover:text-ocean transition-colors">Resource Center</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} StayNomadly, Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
