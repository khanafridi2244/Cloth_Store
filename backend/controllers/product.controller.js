import Product from "../models/Product.model.js";

// GET /api/products
export const getProducts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.newArrival) filter.isNewArrival = req.query.newArrival === "true";
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST /api/products — admin only
// variants come in as JSON string: '[{"color":"Black","image":"url"},...]'
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, sizes, variants, isNewArrival } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      sizes: sizes ? sizes.split(",").map((s) => s.trim()) : [],
      variants: JSON.parse(variants),
      isNewArrival: isNewArrival === "true",
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT /api/products/:id — admin only
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const { name, description, price, category, sizes, variants, isNewArrival, inStock } = req.body;

    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;
    if (category) product.category = category;
    if (sizes) product.sizes = sizes.split(",").map((s) => s.trim());
    if (variants) product.variants = JSON.parse(variants);
    if (isNewArrival !== undefined) product.isNewArrival = isNewArrival === "true";
    if (inStock !== undefined) product.inStock = inStock === "true";

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE /api/products/:id — admin only
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    await product.deleteOne();
    res.json({ message: "Product removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};