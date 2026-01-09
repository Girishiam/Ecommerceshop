import React, { useState } from 'react';
import { Mail, Lock, User, Phone, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

const SignupForm: React.FC = () => {
    const { login, openModal } = useAuth();
    const [step, setStep] = useState(1); // 1: Details, 2: OTP
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        setIsLoading(true);
        // Simulate sending OTP
        setTimeout(() => {
            setStep(2);
            setIsLoading(false);
        }, 1500);
    };

    const verifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate Verification & Login
        setTimeout(() => {
            login({
                id: '2',
                name: formData.name,
                email: formData.email,
                avatar: `https://ui-avatars.com/api/?name=${formData.name}&background=random`
            });
            setIsLoading(false);
        }, 1500);
    };

    if (step === 1) {
        return (
            <form onSubmit={handleSignup} className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                            placeholder="Full Name"
                        />
                    </div>
                    <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            name="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                            placeholder="Phone Number"
                        />
                    </div>
                </div>

                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="Email Address"
                    />
                </div>

                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        name="password"
                        type="password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="Create Password"
                    />
                </div>

                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        name="confirmPassword"
                        type="password"
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="Confirm Password"
                    />
                </div>

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-white text-black hover:bg-gray-200 border-none font-bold mt-2"
                >
                    {isLoading ? 'Processing...' : 'Verify & Create Account'} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="text-center text-sm text-gray-400 mt-4">
                    Already have an account?{' '}
                    <button type="button" onClick={() => openModal('login')} className="text-white font-medium hover:text-gold-500 transition-colors">
                        Sign In
                    </button>
                </div>
            </form>
        );
    }

    if (step === 2) {
        return (
            <div className="space-y-6 animate-fade-in-up">
                <button onClick={() => setStep(1)} className="flex items-center text-xs text-gray-500 hover:text-white transition-colors mb-2">
                    <ArrowLeft className="w-3 h-3 mr-1" /> Back to Details
                </button>

                <div className="text-center">
                    <h3 className="text-xl font-serif text-white mb-1">Verify Phone / Email</h3>
                    <p className="text-gray-400 text-sm">We sent a 4-digit code to {formData.email}</p>
                </div>

                <form onSubmit={verifyOtp} className="space-y-6">
                    <input
                        type="text"
                        maxLength={4}
                        required
                        className="w-full bg-black/20 border border-white/10 rounded-lg py-4 text-center text-3xl tracking-[1em] text-white focus:outline-none focus:border-gold-500 transition-colors font-mono"
                        placeholder="0000"
                        autoFocus
                    />
                    <Button type="submit" disabled={isLoading} className="w-full bg-gold-500 text-black hover:bg-gold-400 border-none">
                        {isLoading ? 'Creating Account...' : 'Complete Signup'}
                    </Button>
                </form>

                <div className="text-center">
                    <button className="text-xs text-gray-500 hover:text-white">Resend Code</button>
                </div>
            </div>
        );
    }

    return null;
};

export default SignupForm;
