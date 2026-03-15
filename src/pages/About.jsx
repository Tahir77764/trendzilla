import React from 'react';
import aboutImg from "../assets/about.jpg";

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-zinc-950 text-white">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 px-6">
                <div className="absolute inset-0 bg-gradient-to-b from-brand/20 to-transparent opacity-20 pointer-events-none"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
                        Redefining <span className="text-brand">Fashion</span> for the Modern Era
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                        At Trendzilla, we believe in empowering individuals through style. We curate premium, forward-thinking aesthetics designed to make you stand out.
                    </p>
                </div>
            </section>

            {/* Our Story / Mission */}
            <section className="py-16 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="rounded-3xl overflow-hidden shadow-2xl shadow-brand/10">
                    <img
                        src={aboutImg}
                        alt="Our Story"
                        className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Our <span className="text-brand">Story</span></h2>
                    <p className="text-zinc-400 mb-6 leading-relaxed">
                        Born from a passion for boundary-pushing design, Trendzilla started as a small capsule collection and quickly evolved into a global movement. We exist at the intersection of high fashion and street culture, continuously blurring the lines to create something entirely new.
                    </p>
                    <p className="text-zinc-400 leading-relaxed mb-8">
                        Every piece tells a story. From sourcing ethical materials to working with innovative designers, our commitment to quality is uncompromising.
                    </p>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
                            <h3 className="text-3xl font-bold text-brand mb-2">50k+</h3>
                            <p className="text-zinc-500 text-sm font-medium">Global Customers</p>
                        </div>
                        <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
                            <h3 className="text-3xl font-bold text-brand mb-2">99%</h3>
                            <p className="text-zinc-500 text-sm font-medium">Positive Reviews</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Core <span className="text-brand">Values</span></h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">The principles that guide our designs and our business.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: 'Innovation', desc: 'Pushing boundaries in fabric technology and avant-garde silhouettes.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                        { title: 'Sustainability', desc: 'Committed to eco-friendly practices and transparent supply chains.', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
                        { title: 'Community', desc: 'Building a culture of inclusivity and expressive individuality.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
                    ].map((value, i) => (
                        <div key={i} className="bg-zinc-900/30 backdrop-blur-sm p-8 rounded-3xl border border-zinc-800 hover:border-brand/50 transition-all duration-300 group hover:-translate-y-1">
                            <div className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors duration-300">
                                <svg className="w-7 h-7 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={value.icon} />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                            <p className="text-zinc-500 leading-relaxed">{value.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
