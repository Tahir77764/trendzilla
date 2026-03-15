import { Link } from "react-router-dom";
import p1 from "../assets/product-1.png";
import p2 from "../assets/product-21.png";
import p6 from "../assets/product-3.png";
import p8 from "../assets/product-4.png";

const TRENDING_PRODUCTS = [
  { id: 1, name: "Phantom Sneaker X", price: "299.00", category: "Footwear", img: p1, trendScore: "High" },
  { id: 2, name: "Sonic Audio Pro", price: "450.00", category: "Audio", img: p2, trendScore: "Viral" },
  { id: 6, name: "Optic Pro System", price: "1200.00", category: "Tech", img: p6, trendScore: "Hot" },
  { id: 8, name: "Sky Drift Racer", price: "850.00", category: "Aviation", img: p8, trendScore: "New" },
];

const TrendingProducts = ({ limit }) => {
  const products = limit ? TRENDING_PRODUCTS.slice(0, limit) : TRENDING_PRODUCTS;

  return (
    <section className="py-24 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-sm uppercase tracking-[0.4em] text-brand font-bold mb-4">
              Now Boarding
            </h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter">
              TRENDING NOW
            </h3>
          </div>
          <Link to="/trending" className="group flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors">
            <span className="text-sm font-bold uppercase tracking-widest">View all trending</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              <div className="relative aspect-square bg-zinc-900 rounded-3xl overflow-hidden mb-6 border border-zinc-800 transition-all duration-700 group-hover:border-brand/40 shadow-2xl">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
                  <span className="bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider text-brand">
                    {product.trendScore}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <Link to="/login" className="block text-center w-full py-4 bg-brand text-black font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-brand/20 active:scale-95 transition-all">
                    SECURE ITEM
                  </Link>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-white font-bold text-lg">{product.name}</h4>
                  <span className="text-zinc-500 font-mono text-sm">${product.price}</span>
                </div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">
                  {product.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
