import React from 'react';
import { Link } from 'react-router-dom';
import limited from "../assets/limited.jpg";
import cyberPunkJacket from "../assets/clothing-1.png";

const LimitedEdition = () => {
    return (
        <section className="py-24 px-6 relative overflow-hidden bg-zinc-950">
            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            <span className="text-sm font-bold text-red-500 tracking-[0.2em] uppercase">Limited Edition</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
                            THE EXCLUSIVES.
                        </h2>
                    </div>
                    <button className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-widest hover:text-brand transition-colors group">
                        Explore Drop
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Featured Limited Item */}
                    <div className="group relative rounded-3xl overflow-hidden bg-zinc-900 aspect-[4/5] lg:aspect-auto h-[600px] border border-zinc-800">
                        <img
                            src={cyberPunkJacket}
                            alt="Cyber Punk Jacket"
                            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                        {/* Status Tags */}
                        <div className="absolute top-6 left-6 flex flex-col gap-2">
                            <div className="bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/20">
                                Genesis Drop
                            </div>
                            <div className="bg-red-500/90 text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                                Only 50 Left
                            </div>
                        </div>

                        {/* Content */}
                        <div className="absolute bottom-6 left-6 right-6">
                            <h3 className="text-3xl font-bold text-white mb-2">Neon Trace Windbreaker</h3>
                            <p className="text-zinc-400 mb-6 line-clamp-2">Constructed from responsive nano-fibers that adapt to urban micro-climates. Limited run of 200 units worldwide.</p>

                            <div className="flex items-center justify-between">
                                <span className="text-2xl font-black text-brand">$450.00</span>
                                <Link to="/login" className="bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-brand transition-colors active:scale-95 inline-block text-center">
                                    PRE-ORDER
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Secondary Grid */}
                    <div className="flex flex-col gap-8">
                        {/* Item 2 */}
                        <div className="group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 h-[284px] flex">
                            <div className="w-1/2 relative overflow-hidden">
                                <img
                                    src={limited}
                                    alt="Stealth Hoodie"
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                                />
                            </div>
                            <div className="w-1/2 p-6 flex flex-col justify-center bg-zinc-950/80 backdrop-blur-sm">
                                <div className="text-xs font-bold text-brand uppercase tracking-widest mb-2">Drop 02</div>
                                <h3 className="text-xl font-bold text-white mb-2">Stealth V2 Hoodie</h3>
                                <p className="text-sm text-zinc-500 mb-4 line-clamp-2">Ultra-dense cotton blend with anti-thermal signature lining.</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <span className="font-bold text-white">$185.00</span>
                                    <button className="text-xs font-bold uppercase hover:text-brand transition-colors">
                                        View Drop
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Timer / Drop Info */}
                        <div className="rounded-3xl border border-zinc-800 bg-black p-8 h-[284px] flex flex-col justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-brand/5 group-hover:bg-brand/10 transition-colors duration-500"></div>

                            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Next Drop Unlocks In</h3>
                            <p className="text-zinc-400 text-sm mb-6 relative z-10">The highly anticipated 'Null Coordinates' collection drops soon. Priority access for newsletter subscribers.</p>

                            {/* Countdown */}
                            <div className="flex gap-4 relative z-10">
                                {[
                                    { label: 'DAYS', value: '03' },
                                    { label: 'HRS', value: '14' },
                                    { label: 'MIN', value: '45' },
                                    { label: 'SEC', value: '22' }
                                ].map((time, i) => (
                                    <div key={i} className="flex flex-col items-center">
                                        <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center mb-2 shadow-inner shadow-black/50">
                                            <span className="text-xl font-black text-white font-mono">{time.value}</span>
                                        </div>
                                        <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase">{time.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LimitedEdition;
