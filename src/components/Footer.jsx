import logo from "../assets/logo.png";
const Footer = () => {
    return (
        <footer className="bg-zinc-950 text-zinc-400 py-16 px-6 border-t border-zinc-900">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand & Mission */}
                <div className="space-y-6">
                    <div className="flex items-center space-x-2">
                        {/* Logo */}
                        <div className="flex items-center group cursor-pointer">
                            <div className="w-32 h-12 flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                                <img src={logo} alt="" />
                            </div>
                        </div>
                    </div>
                    <p className="text-sm leading-relaxed max-w-xs">
                        Redefining modern aesthetics in the digital commerce space. Premium quality, curated collections, and timeless design.
                    </p>
                    <div className="flex space-x-4">
                        {['Twitter', 'Instagram', 'Github'].map((social) => (
                            <a
                                key={social}
                                href="#"
                                className="group transition-all duration-300"
                            >
                                <div className="w-8 h-8 bg-zinc-950 rounded-full flex items-center justify-center border border-zinc-800 group-hover:border-brand/50 group-hover:bg-zinc-900 transition-all">
                                    <span className="text-xs group-hover:text-brand transition-colors">{social[0]}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-6 tracking-tight">Collections</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a href="#" className="hover:text-brand transition-colors">New Arrivals</a></li>
                        <li><a href="#" className="hover:text-brand transition-colors">Best Sellers</a></li>
                        <li><a href="#" className="hover:text-brand transition-colors">Accessories</a></li>
                        <li><a href="#" className="hover:text-brand transition-colors">Limited Edition</a></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="text-white font-semibold mb-6 tracking-tight">Experience</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a href="#" className="hover:text-brand transition-colors">Shipping & Returns</a></li>
                        <li><a href="#" className="hover:text-brand transition-colors">Track Order</a></li>
                        <li><a href="#" className="hover:text-brand transition-colors">Contact Expert</a></li>
                        <li><a href="#" className="hover:text-brand transition-colors">FAQ</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-white font-semibold mb-6 tracking-tight">Join the Movement</h3>
                    <p className="text-sm mb-4">Subscribe for exclusive collection drops and early access.</p>
                    <div className="flex flex-col space-y-3">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 focus:outline-none focus:ring-1 focus:ring-brand/50 text-sm placeholder-zinc-600 transition-all"
                        />
                        <button className="bg-white text-black font-bold py-2.5 rounded-lg hover:bg-brand transition-all duration-300 text-sm active:scale-[0.98]">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                <p>© 2026 Trendzilla Studio. All Rights Reserved.</p>
                <div className="flex space-x-8 mt-4 md:mt-0">
                    <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;