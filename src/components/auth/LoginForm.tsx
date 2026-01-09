import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

const LoginForm: React.FC = () => {
    const { login, openModal } = useAuth();
    const [view, setView] = useState<'login' | 'forgot_email' | 'forgot_otp' | 'reset_password'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Login Handler
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API
        setTimeout(() => {
            login({ id: '1', name: 'James St. Patrick', email, avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' });
            setIsLoading(false);
        }, 1500);
    };

    // Forgot Password Handlers
    const sendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setView('forgot_otp');
            setIsLoading(false);
        }, 1000);
    };

    const verifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setView('reset_password');
            setIsLoading(false);
        }, 1000);
    };

    const resetPassword = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            alert('Password Reset Successfully. Please Login.');
            setView('login');
            setIsLoading(false);
        }, 1000);
    };

    // Render Logic
    if (view === 'login') {
        return (
            <form onSubmit={handleLogin} className="space-y-6">
                <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
                            placeholder="Enter your email"
                        />
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs uppercase tracking-wider text-gray-500">Password</label>
                        <button
                            type="button"
                            onClick={() => setView('forgot_email')}
                            className="text-xs text-gold-500 hover:text-white transition-colors"
                        >
                            Forgot Password?
                        </button>
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type={showPassword ? "text" : "password"}
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-12 pr-12 text-white focus:outline-none focus:border-gold-500 transition-colors"
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gold-500 text-black hover:bg-gold-400 border-none font-bold"
                >
                    {isLoading ? 'Authenticating...' : 'Sign In'} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="text-center text-sm text-gray-400 mt-6">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => openModal('signup')} className="text-white font-medium hover:text-gold-500 transition-colors">
                        Create Account
                    </button>
                </div>
            </form>
        );
    }

    if (view === 'forgot_email') {
        return (
            <PasswordFlowWrapper title="Reset Password" subtitle="Enter your email to receive an OTP." onBack={() => setView('login')}>
                <form onSubmit={sendOtp} className="space-y-6">
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="email"
                            required
                            className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
                            placeholder="Enter your email"
                        />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full bg-white text-black hover:bg-gray-200 border-none">
                        {isLoading ? 'Sending...' : 'Send OTP'}
                    </Button>
                </form>
            </PasswordFlowWrapper>
        );
    }

    if (view === 'forgot_otp') {
        return (
            <PasswordFlowWrapper title="Verify OTP" subtitle="Enter the 4-digit code sent to your email." onBack={() => setView('forgot_email')}>
                <form onSubmit={verifyOtp} className="space-y-6">
                    <input
                        type="text"
                        maxLength={4}
                        required
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-3 text-center text-2xl tracking-[1em] text-white focus:outline-none focus:border-gold-500 transition-colors font-mono"
                        placeholder="0000"
                    />
                    <Button type="submit" disabled={isLoading} className="w-full bg-white text-black hover:bg-gray-200 border-none">
                        {isLoading ? 'Verifying...' : 'Verify Code'}
                    </Button>
                </form>
            </PasswordFlowWrapper>
        );
    }

    if (view === 'reset_password') {
        return (
            <PasswordFlowWrapper title="New Password" subtitle="Create a secure new password." onBack={() => setView('login')}>
                <form onSubmit={resetPassword} className="space-y-6">
                    <input
                        type="password"
                        required
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="New Password"
                    />
                    <input
                        type="password"
                        required
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="Confirm Password"
                    />
                    <Button type="submit" disabled={isLoading} className="w-full bg-gold-500 text-black hover:bg-gold-400 border-none">
                        {isLoading ? 'Updating...' : 'Reset Password'}
                    </Button>
                </form>
            </PasswordFlowWrapper>
        );
    }

    return null;
};

// Helper Wrapper for Sub-Screens
const PasswordFlowWrapper = ({ title, subtitle, onBack, children }: any) => (
    <div className="space-y-6 animate-fade-in-up">
        <button onClick={onBack} className="flex items-center text-xs text-gray-500 hover:text-white transition-colors mb-2">
            <ArrowLeft className="w-3 h-3 mr-1" /> Back
        </button>
        <div>
            <h3 className="text-xl font-serif text-white mb-1">{title}</h3>
            <p className="text-gray-400 text-sm">{subtitle}</p>
        </div>
        {children}
    </div>
);

export default LoginForm;
