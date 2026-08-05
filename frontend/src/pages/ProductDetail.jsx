import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api/products";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);

  useEffect(() => {
    fetchProductById(id).then((res) => {
      setProduct(res.data);
      setSelectedVariant(res.data.variants?.[0] || null);
    });
  }, [id]);

  if (!product) {
    return (
      <p className="px-6 py-8 text-center">
        Loading...
      </p>
    );
  }

  const waNumber = "923127577482";

  const waText =
    "Hi! I'm interested in " +
    product.name +
    " - " +
    (selectedVariant?.color || "");

  const waLink =
    "https://wa.me/" +
    waNumber +
    "?text=" +
    encodeURIComponent(waText);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-12">

      {/* Product Image */}
      <div className="relative">
        <img
          src={selectedVariant?.image}
          alt={selectedVariant?.color || product.name}
          className="w-full rounded-lg object-cover shadow-sm"
        />
      </div>


      {/* Product Details */}
      <div>

        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
          {product.category}
        </p>

        <h1 className="text-2xl font-bold text-gray-900">
          {product.name}
        </h1>

        <p className="text-xl font-semibold text-gray-800 mt-2">
          Rs. {product.price}
        </p>


        <div className="border-t my-5"></div>


        <p className="text-sm text-gray-600 leading-relaxed">
          {product.description}
        </p>


        {/* Sizes */}
        {product.sizes?.length > 0 && (
          <p className="mt-4 text-sm text-gray-700">
            <span className="font-semibold">
              Sizes:
            </span>{" "}
            {product.sizes.join(", ")}
          </p>
        )}


        {/* Color Variants */}
        {product.variants?.length > 0 && (
          <div className="mt-5">

            <p className="text-sm font-semibold text-gray-700 mb-2">
              Color:
              <span className="font-normal ml-1">
                {selectedVariant?.color}
              </span>
            </p>


            <div className="flex gap-3 flex-wrap">

              {product.variants.map((v, i) => (

                <button
                  key={i}
                  onClick={() => setSelectedVariant(v)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition ${
                    selectedVariant?.color === v.color
                      ? "border-black"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >

                  <img
                    src={v.image}
                    alt={v.color}
                    className="w-full h-full object-cover"
                  />

                </button>

              ))}

            </div>

          </div>
        )}



        <div className="border-t my-5"></div>



        {/* WhatsApp */}
        <p className="text-sm font-semibold text-gray-700 mb-3">
          Ask a Question
        </p>


        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded text-sm font-medium"
        >
          WhatsApp Us
        </a>


      </div>

    </div>
  );
}

export default ProductDetail;