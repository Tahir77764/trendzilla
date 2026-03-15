import TrendingProducts from "../components/TrendingProducts";
import LimitedEdition from "../components/LimitedEdition";
import heroBg from "../assets/hero-bg1.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <main>
        {/* Premium Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroBg}
              alt="Futuristic Background"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-transparent to-zinc-950"></div>
          </div>

          {/* Animated Background Gradients */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-brand/10 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-0 -right-4 w-96 h-96 bg-brand/5 rounded-full blur-[128px] animate-pulse delay-700"></div>

          <div className="relative z-10 text-center px-6">
            <h2 className="text-sm uppercase tracking-[0.4em] text-brand font-bold mb-6 animate-fade-in">
              Summer Collection 2026
            </h2>
            <h1 className="text-6xl md:text-8xl font-black mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter">
              BEYOND <br /> TRENDS.
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Experience the fusion of high-street fashion and digital craftsmanship.
              Curated for those who define the future.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/shop" className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-brand transition-all duration-500 scale-100 hover:scale-105 active:scale-95 shadow-xl shadow-white/5">
                SHOP NOW
              </Link>
              <Link to="/collections" className="px-10 py-4 border border-zinc-800 text-white font-bold rounded-full hover:bg-zinc-900 transition-all duration-500">
                VIEW LOOKBOOK
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50">
            <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-brand to-transparent"></div>
          </div>
        </section>

        {/* Trending Products Section */}
        <TrendingProducts limit={4} />

        {/* Limited Edition Section */}
        <LimitedEdition />

        {/* Brand Mission Section */}
        <section className="py-32 px-6 border-y border-zinc-900 bg-black">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-8">Decoded by Design.</h3>
            <p className="text-zinc-500 text-lg leading-relaxed">
              Trendzilla is more than a store. It's a laboratory where style meets technology.
              Every piece in our collection is selected for its ability to transcend the temporary
              and become a permanent part of your identity.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
