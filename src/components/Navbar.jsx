import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X, ChevronRight } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Shop", path: "/shop" },
    { name: "Collections", path: "/collections" },
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Trending", path: "/trending" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 py-4"
          : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-black tracking-tighter flex items-center gap-1 group"
        >
          <span className="text-white group-hover:text-brand transition-colors">TREND</span>
          <span className="text-brand group-hover:text-white transition-colors">ZILLA.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all hover:text-brand ${location.pathname === link.path ? "text-brand" : "text-zinc-400"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex items-center bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 focus-within:border-brand/50 transition-all">
            <Search className="w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="SEARCH ASSETS..."
              className="bg-transparent border-none focus:ring-0 text-[10px] uppercase font-bold tracking-widest text-white w-32 xl:w-48 placeholder:text-zinc-600"
            />
          </div>

          <button
            className="md:hidden text-zinc-400 hover:text-white transition-colors"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="w-5 h-5" />
          </button>

          <Link to="/login" className="text-zinc-400 hover:text-brand transition-colors relative group">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-brand text-black text-[8px] font-black flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
              0
            </span>
          </Link>

          <Link to="/login" className="hidden sm:block text-zinc-400 hover:text-brand transition-colors">
            <User className="w-5 h-5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-1 hover:text-brand transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay (Toggled on mobile) */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-zinc-900 border-b border-zinc-800 p-4 md:hidden animate-in slide-in-from-top duration-300">
          <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3">
            <Search className="w-5 h-5 text-zinc-500 mr-3" />
            <input
              type="text"
              placeholder="SEARCH PRODUCTS..."
              className="bg-transparent border-none focus:ring-0 text-sm uppercase font-bold tracking-widest text-white w-full"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Mobile Menu Slide-out */}
      <div
        className={`fixed inset-0 bg-zinc-950 z-[60] lg:hidden transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex flex-col h-full bg-zinc-950 p-8">
          <div className="flex items-center justify-between mb-16">
            <Link to="/" className="text-2xl font-black tracking-tighter">
              <span className="text-white">TREND</span>
              <span className="text-brand">ZILLA.</span>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white hover:text-brand transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className="group flex items-center justify-between"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <span className={`text-4xl font-black tracking-tighter transition-all group-hover:text-brand ${location.pathname === link.path ? "text-brand" : "text-zinc-600"
                  }`}>
                  {link.name.toUpperCase()}
                </span>
                <ChevronRight className={`w-6 h-6 transition-transform group-hover:translate-x-2 ${location.pathname === link.path ? "text-brand" : "text-zinc-800"
                  }`} />
              </Link>
            ))}
          </div>

          <div className="mt-auto pt-16 border-t border-zinc-900 flex flex-col gap-8">
            <Link
              to="/login"
              className="w-full bg-brand text-black font-black py-5 rounded-2xl text-center uppercase tracking-widest active:scale-95 transition-transform"
            >
              ACCOUNT ACCESS
            </Link>
            <div className="flex justify-between items-center text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">
              <span>© 2026 TRENDZILLA DIVISION</span>
              <div className="flex gap-4">
                <span className="hover:text-white cursor-pointer transition-colors">TW</span>
                <span className="hover:text-white cursor-pointer transition-colors">IG</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
