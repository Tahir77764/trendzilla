import { useState } from "react";
import { Link } from "react-router-dom";
import p1 from "../assets/female1.png";
import p2 from "../assets/female2.png";
import p6 from "../assets/female3.png";
import p7 from "../assets/female4.png";
import p8 from "../assets/female5.png";
import c1 from "../assets/female6.png";
import c2 from "../assets/female7.png";
import c3 from "../assets/female8.png";
import c4 from "../assets/female9.png";
import c5 from "../assets/female10.png";
import c6 from "../assets/female11.png";
import c7 from "../assets/female12.png";

const PRODUCT_TEMPLATES = [
  { name: "Phantom Sneaker", category: "Footwear", img: p1 },
  { name: "Sonic Audio", category: "Audio", img: p2 },
  { name: "Optic Pro", category: "Tech", img: p6 },
  { name: "Cyber Frame", category: "Eyewear", img: p7 },
  { name: "Sky Drift", category: "Aviation", img: p8 },
  { name: "Protocol Hoodie", category: "Apparel", img: c1 },
  { name: "Core T-Shirt", category: "Apparel", img: c2 },
  { name: "Core T-Shirt", category: "Apparel", img: c3 },
  { name: "Core T-Shirt", category: "Apparel", img: c4 },
  { name: "Core T-Shirt", category: "Apparel", img: c5 },
  { name: "Core T-Shirt", category: "Apparel", img: c6 },
  { name: "Core T-Shirt", category: "Apparel", img: c7 },
];

const PRODUCTS = Array.from({ length: 16 }).map((_, i) => {
  const template = PRODUCT_TEMPLATES[i % PRODUCT_TEMPLATES.length];
  return {
    id: i + 1,
    name: `Womens ${template.name} v${Math.floor(i / 6) + 1}`,
    price: (Math.random() * 300 + 100).toFixed(2),
    category: template.category,
    image: template.img,
    isNew: i < 3,
  };
});

const WomensCollection = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const totalPages = Math.ceil(PRODUCTS.length / itemsPerPage);

  const currentProducts = PRODUCTS.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <Link to="/collections" className="text-brand text-xs font-bold uppercase tracking-[0.2em] mb-4 hover:text-white transition-colors flex items-center gap-2 w-fit">
            ← BACK TO COLLECTIONS
          </Link>
          <h1 className="text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter mb-8 mt-6">
            WOMENS DIVISION.
          </h1>
          <p className="text-zinc-500 max-w-xl text-lg mb-12">
            High-voltage aesthetics. Form-fitting synthetics and adaptive wear for the digital frontier.
          </p>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {currentProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden mb-6 border border-zinc-800 transition-all duration-500 group-hover:border-brand/30 shadow-2xl">
                {product.isNew && (
                  <span className="absolute top-4 left-4 z-10 bg-brand text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    New
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <Link to="/login" className="block text-center w-full bg-white text-black font-bold py-3 rounded-xl transition-transform duration-300 translate-y-4 group-hover:translate-y-0 active:scale-95 text-xs uppercase tracking-widest">
                    ADD TO CART
                  </Link>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-brand font-bold uppercase tracking-widest">
                  {product.category}
                </p>
                <div className="flex justify-between items-start">
                  <h3 className="text-white font-bold text-lg group-hover:text-brand transition-colors pr-4">
                    {product.name}
                  </h3>
                  <span className="text-zinc-400 font-mono text-sm">${product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-20 flex items-center justify-center space-x-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:border-brand hover:text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${currentPage === i + 1
                    ? "bg-brand text-black shadow-lg shadow-brand/20 scale-110"
                    : "bg-zinc-900 text-zinc-500 hover:bg-zinc-800"
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-400 hover:border-brand hover:text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WomensCollection;
