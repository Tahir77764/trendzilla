import TrendingProducts from "../components/TrendingProducts";

const Trending = () => {
    return (
        <div className="bg-zinc-950 pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <h1 className="text-6xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter">
                    THE HYPE <br /> CHART.
                </h1>
                <p className="text-zinc-500 text-lg max-w-2xl leading-relaxed">
                    Live from the laboratory. These are the items currently defining the digital landscape. 
                    Updated every hour based on community engagement and global demand.
                </p>
            </div>
            {/* We can pass more products here if we want more, but for now it uses the component */}
            <TrendingProducts />
            
            {/* Added a secondary section for specific curated trends */}
            <section className="py-24 px-6 border-t border-zinc-900">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-zinc-900/50 border border-zinc-800 p-12 rounded-[2.5rem] flex flex-col justify-center">
                        <span className="text-brand text-xs font-bold uppercase tracking-[0.3em] mb-4">Curated Style</span>
                        <h3 className="text-3xl font-black mb-6">THE CYAN PROTOCOL</h3>
                        <p className="text-zinc-500 mb-8 leading-relaxed">
                            Explore the collection that started it all. A study in blue, tech-wear, and 
                            futuristic silhouettes.
                        </p>
                        <button className="w-fit px-8 py-3 border border-zinc-800 rounded-full hover:bg-white hover:text-black transition-all font-bold text-xs uppercase tracking-widest">
                            Shop Protocol
                        </button>
                    </div>
                    <div className="aspect-video bg-gradient-to-br from-brand/20 to-zinc-900 rounded-[2.5rem] border border-zinc-800 animate-pulse"></div>
                </div>
            </section>
        </div>
    );
};

export default Trending;
