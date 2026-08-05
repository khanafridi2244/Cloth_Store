import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="group block">
      <div className="overflow-hidden rounded-lg bg-gray-100 aspect-square">
        <img
          src={product.variants?.[0]?.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mt-3 px-1">
        <h3 className="text-sm font-semibold text-gray-900">{product.name}</h3>
        <p className="text-xs text-gray-400 mt-0.5">{product.category}</p>
        <p className="text-sm font-medium text-gray-800 mt-1">Rs. {product.price}</p>
      </div>
    </Link>
  );
}

export default ProductCard;