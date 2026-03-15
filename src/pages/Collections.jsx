import React from "react";
import { Link } from "react-router-dom";
import mensImg from "../assets/collection-male.jpg";
import womensImg from "../assets/collection-female.jpg";
import kidsImg from "../assets/collection-kids.jpg";

const CATEGORIES = [
  {
    id: "mens",
    title: "MENS.",
    subtitle: "Division 01",
    description: "Engineered stealth apparel. Redefining masculine silhouettes for the modern urban environment.",
    img: mensImg,
    link: "/collections/mens",
  },
  {
    id: "womens",
    title: "WOMENS.",
    subtitle: "Division 02",
    description: "High-voltage aesthetics. Form-fitting synthetics and adaptive wear for the digital frontier.",
    img: womensImg,
    link: "/collections/womens",
  },
  {
    id: "kids",
    title: "KIDS.",
    subtitle: "Division 03",
    description: "Future-proof gear for the next generation. Scaled down techwear without compromise.",
    img: kidsImg,
    link: "/collections/kids",
  },
];

const Collections = () => {
  return (
    <div className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-20">
          <h2 className="text-brand text-xs font-bold uppercase tracking-[0.4em] mb-4">Laboratory Archives</h2>
          <h1 className="text-6xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500 tracking-tighter mb-8">
            COLLECTIONS.
          </h1>
          <p className="text-zinc-500 max-w-xl text-lg">
            Curated sets defined by aesthetic protocol. Select your division and explore the specialized gear engineered for each demographic.
          </p>
        </header>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category) => (
            <Link
              to={category.link}
              key={category.id}
              className="group relative cursor-pointer overflow-hidden rounded-[2rem] bg-zinc-900 border border-zinc-800 transition-all duration-700 hover:border-brand/40 shadow-2xl block h-[600px] lg:h-[700px]"
            >
              {/* Image Container */}
              <div className="absolute inset-0">
                <img
                  src={category.img}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
              </div>

              {/* Tag */}
              <div className="absolute top-6 left-6 z-10">
                <span className="bg-black/50 backdrop-blur-md border border-white/10 text-brand text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-widest block">
                  {category.subtitle}
                </span>
              </div>

              {/* Content Box */}
              <div className="absolute inset-x-0 bottom-0 p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-5xl font-black text-white mb-4 tracking-tighter group-hover:text-brand transition-colors">
                  {category.title}
                </h3>
                <p className="text-zinc-400 mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 leading-relaxed">
                  {category.description}
                </p>

                {/* Button */}
                <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <span className="bg-white text-black px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-brand/10 hover:bg-zinc-200 transition-colors inline-block text-center w-full">
                    EXPLORE DIVISION
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collections;
