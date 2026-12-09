import Category from "../models/Category.model.js";
import Product from "../models/Product.model.js";

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

// GET /api/categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, name: 1 });
    const counts = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);
    const countMap = {};
    counts.forEach((c) => {
      countMap[c._id] = c.count;
    });

    const enriched = categories.map((cat) => ({
      ...cat.toObject(),
      productCount: countMap[cat.name] || 0,
    }));

    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: "Failed to load categories", error: error.message });
  }
};

// POST /api/categories — admin
export const createCategory = async (req, res) => {
  try {
    const { name, description, image, subcategories, isPopular, displayOrder } = req.body;
    if (!name) return res.status(400).json({ message: "Category name is required" });

    const slug = slugify(name);
    const exists = await Category.findOne({ $or: [{ name }, { slug }] });
    if (exists) return res.status(400).json({ message: "Category already exists" });

    const subs = Array.isArray(subcategories)
      ? subcategories.map((s) =>
          typeof s === "string" ? { name: s.trim(), slug: slugify(s) } : { name: s.name, slug: slugify(s.name) }
        )
      : [];

    const category = await Category.create({
      name: name.trim(),
      slug,
      description: description || "",
      image: image || "",
      subcategories: subs,
      isPopular: isPopular !== false,
      displayOrder: Number(displayOrder ?? 0),
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: "Failed to create category", error: error.message });
  }
};

// PUT /api/categories/:id — admin
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    const { name, description, image, subcategories, isPopular, displayOrder } = req.body;
    if (name) {
      category.name = name.trim();
      category.slug = slugify(name);
    }
    if (description !== undefined) category.description = description;
    if (image !== undefined) category.image = image;
    if (isPopular !== undefined) category.isPopular = Boolean(isPopular);
    if (displayOrder !== undefined) category.displayOrder = Number(displayOrder);
    if (Array.isArray(subcategories)) {
      category.subcategories = subcategories.map((s) =>
        typeof s === "string" ? { name: s.trim(), slug: slugify(s) } : { name: s.name, slug: slugify(s.name) }
      );
    }

    const updated = await category.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update category", error: error.message });
  }
};

// DELETE /api/categories/:id — admin
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    await category.deleteOne();
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete category", error: error.message });
  }
};
