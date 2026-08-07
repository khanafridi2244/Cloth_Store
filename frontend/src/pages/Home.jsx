import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import AboutSection from "../components/AboutSection";
import BrandsSection from "../components/BrandsSection";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";

const heroImages = [hero1, hero2, hero3];

function Home() {
  const [current, setCurrent] = useState(0);
  const [newArrivals, setNewArrivals] = useState([]);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Fetch new arrivals
  useEffect(() => {
    fetchProducts({ newArrival: true }).then((res) => setNewArrivals(res.data));
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative w-full h-[500px] overflow-hidden">
        {heroImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={"hero " + (i + 1)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Overlay text */}
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Brothers Clothes
          </h1>
          <p className="mt-3 text-lg md:text-xl text-white/80">
            Premium Fabrics — Zangali Nehar, Peshawar
          </p>
          <Link
            to="/catalog"
            className="mt-6 bg-white text-black px-6 py-2.5 rounded text-sm font-semibold hover:bg-gray-100 transition"
          >
            Shop Now
          </Link>
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                i === current ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-14">
          <h2 className="text-2xl font-bold text-center mb-2">New Arrivals</h2>
          <div className="w-16 h-0.5 bg-red-500 mx-auto mb-8"></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {newArrivals.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/catalog"
              className="border border-black px-8 py-2.5 text-sm font-medium hover:bg-black hover:text-white transition"
            >
              View All Products
            </Link>
          </div>
        </div>
      )}
       {/* About Section */}
       <AboutSection />

         <BrandsSection />
    </div>
  );
}

export default Home;