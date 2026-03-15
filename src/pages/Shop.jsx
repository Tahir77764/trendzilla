import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import p1 from "../assets/product-1.png";
import p2 from "../assets/product-2.png";
import p3 from "../assets/product-3.png";
import p4 from "../assets/product-4.png";
import p5 from "../assets/product-5.png";
import p6 from "../assets/product-6.png";
import p7 from "../assets/product-7.png";
import p8 from "../assets/product-8.png";
import c1 from "../assets/clothing-1.png";
import c2 from "../assets/clothing-2.png";

const PRODUCT_TEMPLATES = [
  { name: "Phantom Sneaker", category: "Footwear", img: p1 },
  { name: "Sonic Audio", category: "Audio", img: p2 },
  { name: "Decoded Chrono", category: "Accessories", img: p3 },
  { name: "Vertex Pack", category: "Gear", img: p4 },
  { name: "Aura Shell", category: "Apparel", img: p5 },
  { name: "Optic Pro", category: "Tech", img: p6 },
  { name: "Cyber Frame", category: "Eyewear", img: p7 },
  { name: "Sky Drift", category: "Aviation", img: p8 },
  { name: "Protocol Hoodie", category: "Apparel", img: c1 },
  { name: "Core T-Shirt", category: "Apparel", img: c2 },
];

// Generate 30 items for the shop
const PRODUCTS = Array.from({ length: 30 }).map((_, i) => {
  const template = PRODUCT_TEMPLATES[i % PRODUCT_TEMPLATES.length];
  return {
    id: i + 1,
    name: `${template.name} v${Math.floor(i / 10) + 1}`,
    price: (Math.random() * 500 + 100).toFixed(2),
    category: template.category,
    image: template.img,
    isNew: i < 5,
  };
});

const CATEGORIES = ["All", "Apparel", "Footwear", "Accessories", "Tech", "Audio", "Gear", "Eyewear", "Aviation"];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search') || '';

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <h2 className="text-brand text-xs font-bold uppercase tracking-[0.4em] mb-4">Complete Archive</h2>
          {searchQuery ? (
            <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter mb-8">
              RESULTS FOR "{searchQuery}"
            </h1>
          ) : (
            <h1 className="text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter mb-8">
              SHOP ALL.
            </h1>
          )}
          <p className="text-zinc-500 max-w-xl text-lg mb-12">
            {searchQuery ? `Showing matches across all categories.` : `The full spectrum of Trendzilla equipment. Browse our complete catalogue of high-street apparel and tactical accessories.`}
          </p>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === category 
                    ? "bg-white text-black shadow-lg shadow-white/10" 
                    : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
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
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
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

        {/* Empty State */}
        {currentProducts.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-bold text-zinc-500">
              {searchQuery ? `No artifacts found matching "${searchQuery}".` : `No products found in this category.`}
            </h3>
            <button 
              onClick={() => {
                setActiveCategory("All");
                if (searchQuery) window.history.pushState({}, '', '/shop');
              }}
              className="mt-6 px-8 py-3 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-white hover:text-black transition-colors text-xs font-bold uppercase tracking-widest"
            >
              Clear Filters
            </button>
          </div>
        )}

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

export default Shop;
