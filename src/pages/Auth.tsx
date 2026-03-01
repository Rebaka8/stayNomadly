import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function AuthPage() {
    const [isSignIn, setIsSignIn] = useState(true);
    const navigate = useNavigate();

    // State for login
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    // State for signup
    const [signupName, setSignupName] = useState('');
    const [signupRole, setSignupRole] = useState('tourist');

    const handleAuth = (e: React.FormEvent) => {
        e.preventDefault();

        let userRole = 'tourist';
        let userName = 'Traveler';
        let userEmail = isSignIn ? loginEmail : signupName + '@example.com'; // Fallback for email

        if (isSignIn) {
            if (loginEmail.trim().toLowerCase() === 'rebakameda@gmail.com' && loginPassword === 'Homestay@232') {
                userRole = 'admin';
                userName = 'rebakameda';
            } else {
                // Change the username to be based on the user's email prefix if not admin
                userName = loginEmail.split('@')[0] || 'User';
            }
        } else {
            userRole = signupRole;
            userName = signupName || 'Traveler';
        }

        // Save to localstorage with email
        localStorage.setItem('stayNomadlyUser', JSON.stringify({ name: userName, role: userRole, email: userEmail }));

        // Dispatch custom event to update navbar instantly
        window.dispatchEvent(new Event('authChange'));

        // Redirect based on role
        if (userRole === 'admin') navigate('/admin');
        else if (userRole === 'host') navigate('/host');
        else if (userRole === 'guide') navigate('/guide');
        else navigate('/');
    };

    return (
        <div className="min-h-screen bg-sand flex items-center justify-center p-6 relative overflow-hidden">
            {/* Dynamic Background Glows */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-ocean/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-sunset/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            {/* Auth Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="w-full max-w-lg liquid-glass rounded-3xl p-8 md:p-12 relative z-10 shadow-2xl"
            >
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">
                        {isSignIn ? 'Welcome Back' : 'Join StayNomadly'}
                    </h1>
                    <p className="text-slate-500">
                        {isSignIn ? 'Sign in to access your trips and saved homes.' : 'Discover extraordinary places to stay.'}
                    </p>
                </div>

                <AnimatePresence mode="wait">
                    {isSignIn ? (
                        <motion.form
                            key="signin"
                            onSubmit={handleAuth}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-5"
                        >
                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Email ID</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        value={loginEmail}
                                        onChange={(e) => setLoginEmail(e.target.value)}
                                        placeholder="Enter your email..."
                                        className="w-full bg-white/60 focus:bg-white border border-black/10 focus:border-sunset pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        value={loginPassword}
                                        onChange={(e) => setLoginPassword(e.target.value)}
                                        placeholder="Enter your password..."
                                        className="w-full bg-white/60 focus:bg-white border border-black/10 focus:border-sunset pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all shadow-sm"
                                    />
                                </div>
                                <div className="flex justify-end pt-1">
                                    <a href="#" className="text-sm font-semibold text-sunset hover:text-ocean transition-colors">
                                        Forget Password?
                                    </a>
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-colors shadow-lg mt-4 text-lg cursor-pointer">
                                Sign In
                            </button>

                            <p className="text-center text-slate-500 font-medium pt-4">
                                Don't have an account?{' '}
                                <button
                                    type="button"
                                    onClick={() => setIsSignIn(false)}
                                    className="text-sunset font-bold hover:text-ocean transition-colors"
                                >
                                    Sign Up
                                </button>
                            </p>
                        </motion.form>
                    ) : (
                        <motion.form
                            key="signup"
                            onSubmit={handleAuth}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4"
                        >
                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        required
                                        value={signupName}
                                        onChange={(e) => setSignupName(e.target.value)}
                                        placeholder="Enter your name..."
                                        className="w-full bg-white/60 focus:bg-white border border-black/10 focus:border-sunset pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Select Role</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['tourist', 'host', 'guide'].map((role) => (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => setSignupRole(role)}
                                            className={cn(
                                                "py-3 rounded-xl text-sm font-bold capitalize transition-colors border",
                                                signupRole === role
                                                    ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                                                    : "bg-white/50 border-black/10 text-slate-600 hover:bg-white"
                                            )}
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email..."
                                        className="w-full bg-white/60 focus:bg-white border border-black/10 focus:border-sunset pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        placeholder="Enter your password..."
                                        className="w-full bg-white/60 focus:bg-white border border-black/10 focus:border-sunset pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Confirm Password</label>
                                <div className="relative">
                                    <CheckCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="password"
                                        required
                                        placeholder="Re-enter your password..."
                                        className="w-full bg-white/60 focus:bg-white border border-black/10 focus:border-sunset pl-12 pr-4 py-3.5 rounded-2xl outline-none transition-all shadow-sm"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-gradient-to-r from-sunset to-ocean hover:opacity-90 text-white font-bold py-4 rounded-2xl transition-opacity shadow-lg mt-6 text-lg skew-morphism cursor-pointer">
                                Create Account
                            </button>

                            <p className="text-center text-slate-500 font-medium pt-4">
                                Already have an account?{' '}
                                <button
                                    type="button"
                                    onClick={() => setIsSignIn(true)}
                                    className="text-ocean font-bold hover:text-sunset transition-colors"
                                >
                                    Sign In
                                </button>
                            </p>
                        </motion.form>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
