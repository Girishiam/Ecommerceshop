import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import Newsletter from '../components/home/Newsletter';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        // Form submission logic would go here
        alert('Thank you for contacting us. We will get back to you shortly.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    return (
        <div className="bg-white dark:bg-black min-h-screen pt-32 pb-20">
            <div className="container max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-5xl md:text-6xl text-gray-900 dark:text-white mb-6"
                    >
                        Get in <span className="text-gold-500 italic">Touch</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto font-light"
                    >
                        Whether you have a question about our spirits, interested in a private tasting, or looking for wholesale opportunities, we're here to help.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-12"
                    >
                        <div>
                            <h3 className="font-serif text-2xl text-gray-900 dark:text-white mb-6 border-b border-gold-500/30 pb-4 inline-block">
                                Contact Information
                            </h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4 group">
                                    <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                                        <Mail className="w-6 h-6 text-gold-500" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white text-lg">Email Us</p>
                                        <p className="text-gray-500 dark:text-gray-400 font-light">
                                            General: info@wlighting.com<br />
                                            Wholesale: sales@wlighting.com
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                                        <Phone className="w-6 h-6 text-gold-500" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white text-lg">Call Us</p>
                                        <p className="text-gray-500 dark:text-gray-400 font-light">
                                            +1 (615) 555-0128
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">Mon-Fri, 9am - 5pm CST</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 group">
                                    <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                                        <MessageSquare className="w-6 h-6 text-gold-500" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-white text-lg">Press & Media</p>
                                        <p className="text-gray-500 dark:text-gray-400 font-light">
                                            For press inquiries, please contact<br />
                                            press@wlighting.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-serif text-2xl text-gray-900 dark:text-white mb-6 border-b border-gold-500/30 pb-4 inline-block">
                                Visit Our Distillery
                            </h3>
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                                    <MapPin className="w-6 h-6 text-gold-500" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white text-lg">Main Location</p>
                                    <p className="text-gray-500 dark:text-gray-400 font-light">
                                        128 Distiller's Way<br />
                                        Nashville, TN 37203
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-gray-50 dark:bg-white/5 p-8 md:p-10 rounded-sm border border-gray-200 dark:border-white/10"
                    >
                        <h3 className="font-serif text-2xl text-gray-900 dark:text-white mb-8">Send a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/20 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/20 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/20 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors"
                                    placeholder="How can we help?"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full bg-white dark:bg-black border border-gray-300 dark:border-white/20 px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-gold-500 transition-colors resize-none"
                                    placeholder="Write your message here..."
                                />
                            </div>

                            <Button type="submit" variant="primary" className="w-full py-4 text-base tracking-widest uppercase">
                                Send Message <Send className="w-4 h-4 ml-2" />
                            </Button>
                        </form>
                    </motion.div>
                </div>

            </div>

            {/* Newsletter */}
            <Newsletter />
        </div>
    );
};

export default Contact;
