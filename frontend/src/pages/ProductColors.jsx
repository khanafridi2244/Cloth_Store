import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api/products";

function ProductColors() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductById(id).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p className="px-6 py-8 text-center">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-center mb-2">{product.name}</h2>
      <div className="w-16 h-0.5 bg-red-500 mx-auto mb-8"></div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {product.variants.map((v, i) => (
          <div
            key={i}
            onClick={() => navigate(`/product/${id}/color/${i}`)}
            className="cursor-pointer group"
          >
            <div className="overflow-hidden rounded-lg bg-gray-100 aspect-square">
              <img
                src={v.image}
                alt={v.color}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="mt-3 px-1">
              <h3 className="text-sm font-semibold text-gray-900">{v.color}</h3>
              <p className="text-sm font-medium text-gray-800 mt-1">Rs. {product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductColors;