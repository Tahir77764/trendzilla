import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="min-h-screen pt-32 pb-24 px-6 flex items-center justify-center relative overflow-hidden bg-black">
            {/* Background Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/5 rounded-full blur-[120px] pointer-events-none"></div>
            
            <div className="max-w-md w-full relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-black mb-4 tracking-tight text-white">
                        WELCOME BACK
                    </h1>
                    <p className="text-zinc-500 text-sm">
                        Enter your credentials to access your account.
                    </p>
                </div>
                
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden backdrop-blur-xl">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2" htmlFor="email">
                                Email Address
                            </label>
                            <input 
                                type="email" 
                                id="email"
                                className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50 transition-colors"
                                placeholder="name@example.com"
                            />
                        </div>
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest" htmlFor="password">
                                    Password
                                </label>
                                <a href="#" className="text-[10px] text-brand hover:text-white transition-colors">
                                    Forgot Password?
                                </a>
                            </div>
                            <input 
                                type="password" 
                                id="password"
                                className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand/50 transition-colors"
                                placeholder="••••••••"
                            />
                        </div>
                        
                        <button 
                            type="button"
                            className="w-full py-4 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-brand transition-all duration-300 active:scale-95 shadow-lg shadow-white/5"
                        >
                            Sign In
                        </button>
                    </form>
                    
                    <div className="mt-8 pt-6 border-t border-zinc-800 text-center">
                        <p className="text-sm text-zinc-500">
                            Don't have an account?{' '}
                            <a href="#" className="text-white font-bold hover:text-brand transition-colors">
                                Create one
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
