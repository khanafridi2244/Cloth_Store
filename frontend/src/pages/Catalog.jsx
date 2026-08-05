import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/products";
import ProductCard from "../components/ProductCard";

function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const newArrival = searchParams.get("newArrival") || "";

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category) params.category = category;
    if (newArrival) params.newArrival = newArrival;
    fetchProducts(params)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [category, newArrival]);

  const setCategory = (cat) => {
    const next = new URLSearchParams();
    if (cat) next.set("category", cat);
    setSearchParams(next);
  };

  const categories = ["", "Men", "Women", "Kids"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-2">
        {category ? `${category} Collection` : "All Products"}
      </h1>
      <div className="w-16 h-0.5 bg-red-500 mx-auto mb-8"></div>

      <div className="flex gap-3 mb-8 justify-center flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-1.5 rounded-full border text-sm font-medium transition ${
              category === cat
                ? "bg-black text-white border-black"
                : "bg-white text-gray-700 border-gray-300 hover:border-black"
            }`}
          >
            {cat || "All"}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-400">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-400">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalog;