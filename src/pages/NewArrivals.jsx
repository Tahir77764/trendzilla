import { Link } from "react-router-dom";
import c1 from "../assets/clothing-1.png";
import c2 from "../assets/clothing-2.png";
const COLLECTIONS = [
    {
        id: "techwear",
        title: "TECHWEAR ESSENTIALS",
        description: "The core of futuristic apparel. Engineered for the urban environment.",
        image: c1,
        itemCount: 12,
    },
    {
        id: "minimal",
        title: "MINIMAL OVERSIZE",
        description: "Clean silhouettes meets heavy-weight premium cotton.",
        image: c2,
        itemCount: 15,
    },
];

const NewArrivals = () => {
    return (
        <div className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <h1 className="text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter">
                        NEW ARRIVALS
                    </h1>
                    <p className="text-zinc-500 max-w-xl">
                        Explore our latest drop. Merging futuristic aesthetics with ultimate comfort. Define your stride with the Decoded series.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {COLLECTIONS.map((col) => (
                        <div key={col.id} className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-zinc-800 transition-all duration-700 hover:border-brand/30">
                            <div className="aspect-[16/9] md:aspect-[4/3] relative overflow-hidden">
                                <img
                                    src={col.image}
                                    alt={col.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                            </div>

                            <div className="absolute bottom-0 inset-x-0 p-12 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-brand text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">{col.itemCount} PIECES AVAILABLE</span>
                                <h3 className="text-4xl font-black text-white mb-4 tracking-tight">{col.title}</h3>
                                <p className="text-zinc-400 max-w-sm mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                    {col.description}
                                </p>
                                <div className="flex items-center space-x-4">
                                    <button className="bg-white text-black px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand transition-colors">
                                        EXPLORE ARCHIVE
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewArrivals;

