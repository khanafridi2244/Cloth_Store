import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchProductById, updateProduct } from "../api/products";

function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "Men",
    sizes: "",
    isNewArrival: true,
  });
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProductById(id).then((res) => {
      const p = res.data;
      setForm({
        name: p.name,
        description: p.description,
        price: p.price,
        category: p.category,
        sizes: p.sizes?.join(",") || "",
        isNewArrival: p.isNewArrival,
      });
      setVariants(p.variants.map((v) => ({ color: v.color, image: null, existingImage: v.image })));
      setFetching(false);
    });
  }, [id]);

  const addVariant = () =>
    setVariants([...variants, { color: "", image: null, existingImage: null }]);

  const removeVariant = (i) =>
    setVariants(variants.filter((_, idx) => idx !== i));

  const updateVariant = (i, field, value) => {
    const updated = [...variants];
    updated[i][field] = value;
    setVariants(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const uploadedVariants = await Promise.all(
        variants.map(async (v) => {
          if (v.image) {
            const fd = new FormData();
            fd.append("images", v.image);
            const res = await fetch("http://localhost:5000/api/admin/upload", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
              },
              body: fd,
            });
            const data = await res.json();
            return { color: v.color, image: data.url };
          }
          return { color: v.color, image: v.existingImage };
        })
      );

      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("price", form.price);
      fd.append("category", form.category);
      fd.append("sizes", form.sizes);
      fd.append("isNewArrival", form.isNewArrival);
      fd.append("variants", JSON.stringify(uploadedVariants));

      await updateProduct(id, fd);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <p className="px-6 py-8 text-center">Loading...</p>;

  return (
    <div className="px-6 py-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          placeholder="Product name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded px-3 py-2 text-sm"
          required
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border rounded px-3 py-2 text-sm h-24"
          required
        />
        <input
          placeholder="Price (Rs.)"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border rounded px-3 py-2 text-sm"
          required
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border rounded px-3 py-2 text-sm"
        >
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>
        <input
          placeholder="Sizes (e.g. S,M,L,XL)"
          value={form.sizes}
          onChange={(e) => setForm({ ...form, sizes: e.target.value })}
          className="border rounded px-3 py-2 text-sm"
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.isNewArrival}
            onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
          />
          Mark as New Arrival
        </label>

        <div>
          <h2 className="font-semibold mb-2">Color Variants</h2>
          {variants.map((v, i) => (
            <div key={i} className="flex gap-3 items-center mb-3 flex-wrap">
              <input
                placeholder="Color name"
                value={v.color}
                onChange={(e) => updateVariant(i, "color", e.target.value)}
                className="border rounded px-3 py-2 text-sm w-40"
                required
              />
              {v.existingImage && (
                <img
                  src={v.existingImage}
                  alt={v.color}
                  className="w-12 h-12 object-cover rounded border"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => updateVariant(i, "image", e.target.files[0])}
                className="text-sm"
              />
              {variants.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeVariant(i)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addVariant}
            className="text-sm text-blue-600 hover:underline"
          >
            + Add another color
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white py-2 rounded text-sm mt-2"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default AdminEditProduct;