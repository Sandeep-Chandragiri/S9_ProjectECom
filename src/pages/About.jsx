import React from 'react';
import { Shield, Truck, Heart, Zap, Code, Users } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen py-12 px-4 md:px-8 max-w-7xl mx-auto text-white">

            {/* Header Section */}
            <div className="text-center mb-16 animate-fade-in">
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#FCEE21] to-[#D4AF37]">
                    About XAVION
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                    XAVION is a modern premium shopping platform designed to deliver high-quality products with a seamless digital experience.
                    Our mission is to combine technology, design, and trust to redefine how users shop online.
                </p>
            </div>

            {/* Mission & Vision Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                <div className="glass-panel p-8 rounded-3xl border border-[#2A2A2A] hover:border-[#D4AF37]/30 transition-all duration-300 animate-slide-up">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-[#D4AF37]/10 rounded-xl text-[#D4AF37]">
                            <Zap size={32} />
                        </div>
                        <h2 className="text-3xl font-bold">Our Mission</h2>
                    </div>
                    <ul className="space-y-4 text-gray-300">
                        <li className="flex items-start gap-3">
                            <span className="text-[#D4AF37] mt-1">•</span>
                            Provide premium products curated for quality and style.
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#D4AF37] mt-1">•</span>
                            Deliver a smooth, fast, and secure shopping experience.
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#D4AF37] mt-1">•</span>
                            Maintain absolute trust and transparency with our customers.
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-[#D4AF37] mt-1">•</span>
                            Focus on customer satisfaction above all else.
                        </li>
                    </ul>
                </div>

                <div className="glass-panel p-8 rounded-3xl border border-[#2A2A2A] hover:border-[#D4AF37]/30 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-[#D4AF37]/10 rounded-xl text-[#D4AF37]">
                            <Heart size={32} />
                        </div>
                        <h2 className="text-3xl font-bold">Our Vision</h2>
                    </div>
                    <p className="text-gray-300 text-lg leading-relaxed">
                        To become a trusted global e-commerce brand known for innovation, quality, and a customer-first approach.
                        We envision a world where premium shopping is accessible, transparent, and effortlessly stylish.
                    </p>
                </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-20">
                <h2 className="text-3xl font-bold text-center mb-12">Why Choose XAVION?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: <Shield size={32} />, title: "Secure Authentication", desc: "Your data is safe with our modern security standards." },
                        { icon: <Truck size={32} />, title: "Fast Delivery", desc: "Optimized logistics for quick and reliable shipping." },
                        { icon: <Heart size={32} />, title: "Curated Selection", desc: "Only the best premium products make it to our store." },
                        { icon: <Users size={32} />, title: "Customer First", desc: "24/7 support dedicated to your satisfaction." }
                    ].map((feature, index) => (
                        <div key={index} className="glass-panel p-6 rounded-2xl text-center hover:-translate-y-2 transition-transform duration-300 border border-[#2A2A2A] hover:border-[#D4AF37]/50 group">
                            <div className="w-16 h-16 mx-auto bg-[#1A1A1A] rounded-full flex items-center justify-center text-gray-400 group-hover:text-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-colors mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-gray-500 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Technology Stack */}
            <div className="mb-20 text-center">
                <h2 className="text-3xl font-bold mb-8">Powered by Modern Tech</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    {['React', 'Tailwind CSS', 'Vite', 'Lucide Icons', 'Context API', 'Local Storage'].map((tech, index) => (
                        <span key={index} className="px-6 py-2 rounded-full glass-panel border border-[#2A2A2A] text-gray-300 font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-default">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Customer Promise */}
            <div className="glass-panel p-10 rounded-3xl text-center border border-[#D4AF37]/20 bg-gradient-to-b from-[#D4AF37]/5 to-transparent">
                <h2 className="text-3xl font-bold mb-4 text-[#D4AF37]">Our Promise</h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    At XAVION, we promise quality, reliability, and a premium shopping journey tailored for modern users.
                    We are committed to excellence in every click.
                </p>
            </div>

        </div>
    );
};

export default About;
