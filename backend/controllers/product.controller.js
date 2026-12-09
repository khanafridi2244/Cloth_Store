import mongoose from "mongoose";
import Product from "../models/Product.model.js";
import Review from "../models/Review.model.js";
import Order from "../models/Order.model.js";

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

// GET /api/products
export const getProducts = async (req, res) => {
  try {
    const {
      category,
      subcategory,
      search,
      minPrice,
      maxPrice,
      color,
      season,
      fabricType,
      featured,
      bestSeller,
      newArrival,
      specialOffer,
      inStock,
      sort = "newest",
      page = 1,
      limit = 50,
    } = req.query;

    const filter = {};

    if (category && category !== "All") {
      filter.category = new RegExp(`^${category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
    }
    if (subcategory && subcategory !== "All") {
      filter.subcategory = new RegExp(`^${subcategory.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
    }
    if (fabricType && fabricType !== "All") {
      filter.$or = [
        { subcategory: new RegExp(fabricType, "i") },
        { name: new RegExp(fabricType, "i") },
        { composition: new RegExp(fabricType, "i") },
      ];
    }
    if (season && season !== "All") {
      filter.season = season;
    }
    if (color && color !== "All") {
      filter["colors.name"] = new RegExp(color, "i");
    }
    if (featured === "true") filter.isFeatured = true;
    // Note: newArrival=true automatically sorts by creation date (createdAt: -1)
    // and bestSeller=true automatically ranks by actual order sales data below.
    if (specialOffer === "true") {
      filter.$or = [{ isSpecialOffer: true }, { discountPercent: { $gt: 0 } }];
    }
    if (inStock === "true") filter.stockMeters = { $gt: 0 };

    if (minPrice || maxPrice) {
      filter.pricePerMeter = {};
      if (minPrice) filter.pricePerMeter.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerMeter.$lte = Number(maxPrice);
    }

    if (search) {
      const regex = new RegExp(search.trim(), "i");
      const searchCond = [
        { name: regex },
        { description: regex },
        { category: regex },
        { subcategory: regex },
        { composition: regex },
        { recommendedUses: regex },
      ];
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, { $or: searchCond }];
        delete filter.$or;
      } else {
        filter.$or = searchCond;
      }
    }

    let sortObj = { createdAt: -1 };
    if (sort === "price_asc") sortObj = { pricePerMeter: 1 };
    else if (sort === "price_desc") sortObj = { pricePerMeter: -1 };
    else if (sort === "popular") sortObj = { popularity: -1, rating: -1 };
    else if (sort === "rating") sortObj = { rating: -1 };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Math.min(100, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Automatically calculate Best Sellers using actual sales data from Orders + salesCount
    if (bestSeller === "true") {
      const salesAgg = await Order.aggregate([
        { $match: { status: { $nin: ["Cancelled", "Returned"] } } },
        { $unwind: "$items" },
        {
          $group: {
            _id: "$items.product",
            totalMetersSold: { $sum: "$items.meters" },
            orderCount: { $sum: 1 },
          },
        },
      ]);

      const salesMap = new Map();
      salesAgg.forEach((row) => {
        if (row._id) salesMap.set(row._id.toString(), row.totalMetersSold);
      });

      const allMatching = await Product.find(filter);
      const ranked = allMatching
        .map((p) => {
          const obj = p.toObject();
          const orderSold = salesMap.get(p._id.toString()) || 0;
          const totalSold = orderSold + (p.salesCount || 0);
          return { ...obj, actualSales: totalSold };
        })
        .sort((a, b) => {
          if (b.actualSales !== a.actualSales) return b.actualSales - a.actualSales;
          return (b.popularity || 0) - (a.popularity || 0);
        });

      const sliced = ranked.slice(skip, skip + limitNum);
      return res.json({
        products: sliced,
        total: ranked.length,
        page: pageNum,
        pages: Math.ceil(ranked.length / limitNum),
      });
    }

    if (newArrival === "true") {
      sortObj = { createdAt: -1 };
    }

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(limitNum),
      Product.countDocuments(filter),
    ]);

    res.json({
      products,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

// GET /api/products/:idOrSlug
export const getProductByIdOrSlug = async (req, res) => {
  try {
    const { idOrSlug } = req.params;
    let product;
    if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
      product = await Product.findById(idOrSlug);
    }
    if (!product) {
      product = await Product.findOne({ slug: idOrSlug });
    }
    if (!product) return res.status(404).json({ message: "Fabric product not found" });

    const [reviews, relatedProducts] = await Promise.all([
      Review.find({ product: product._id, isApproved: true }).sort({ createdAt: -1 }),
      Product.find({
        category: product.category,
        _id: { $ne: product._id },
      })
        .limit(4)
        .sort({ popularity: -1 }),
    ]);

    res.json({ product, reviews, relatedProducts });
  } catch (error) {
    res.status(500).json({ message: "Failed to load product", error: error.message });
  }
};

// POST /api/products — admin only
export const createProduct = async (req, res) => {
  try {
    const body = req.body;
    const baseSlug = slugify(body.name || "fabric");
    const existingSlug = await Product.findOne({ slug: baseSlug });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const parseArray = (val) => {
      if (Array.isArray(val)) return val;
      if (typeof val === "string") {
        try {
          const parsed = JSON.parse(val);
          if (Array.isArray(parsed)) return parsed;
        } catch {
          return val
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }
      }
      return [];
    };

    const product = await Product.create({
      name: body.name,
      slug,
      sku: body.sku || `ZL-${Date.now().toString().slice(-5)}`,
      description: body.description,
      category: body.category,
      subcategory: body.subcategory || "",
      pricePerMeter: Number(body.pricePerMeter),
      originalPricePerMeter: body.originalPricePerMeter ? Number(body.originalPricePerMeter) : null,
      composition: body.composition || "100% Pure Textile",
      qualityTexture: body.qualityTexture || "Fine weave, breathable finish",
      fabricWidth: body.fabricWidth || "54 inches (1.37 meters)",
      season: body.season || "All Season",
      recommendedUses: parseArray(body.recommendedUses),
      designsPatterns: parseArray(body.designsPatterns),
      colors: typeof body.colors === "string" ? JSON.parse(body.colors) : body.colors || [],
      images: parseArray(body.images),
      stockMeters: Number(body.stockMeters ?? 100),
      minOrderMeters: Number(body.minOrderMeters ?? 1),
      isFeatured: body.isFeatured === true || body.isFeatured === "true",
      isBestSeller: body.isBestSeller === true || body.isBestSeller === "true",
      isNewArrival: body.isNewArrival === true || body.isNewArrival === "true",
      isSpecialOffer: body.isSpecialOffer === true || body.isSpecialOffer === "true",
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error: error.message });
  }
};

// PUT /api/products/:id — admin only
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const body = req.body;
    const parseArray = (val) => {
      if (Array.isArray(val)) return val;
      if (typeof val === "string") {
        try {
          const parsed = JSON.parse(val);
          if (Array.isArray(parsed)) return parsed;
        } catch {
          return val
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }
      }
      return [];
    };

    if (body.name !== undefined) product.name = body.name;
    if (body.description !== undefined) product.description = body.description;
    if (body.category !== undefined) product.category = body.category;
    if (body.subcategory !== undefined) product.subcategory = body.subcategory;
    if (body.pricePerMeter !== undefined) product.pricePerMeter = Number(body.pricePerMeter);
    if (body.originalPricePerMeter !== undefined) {
      product.originalPricePerMeter = body.originalPricePerMeter
        ? Number(body.originalPricePerMeter)
        : null;
    }
    if (body.composition !== undefined) product.composition = body.composition;
    if (body.qualityTexture !== undefined) product.qualityTexture = body.qualityTexture;
    if (body.fabricWidth !== undefined) product.fabricWidth = body.fabricWidth;
    if (body.season !== undefined) product.season = body.season;
    if (body.recommendedUses !== undefined) product.recommendedUses = parseArray(body.recommendedUses);
    if (body.designsPatterns !== undefined) product.designsPatterns = parseArray(body.designsPatterns);
    if (body.colors !== undefined) {
      product.colors = typeof body.colors === "string" ? JSON.parse(body.colors) : body.colors;
    }
    if (body.images !== undefined) product.images = parseArray(body.images);
    if (body.stockMeters !== undefined) product.stockMeters = Number(body.stockMeters);
    if (body.minOrderMeters !== undefined) product.minOrderMeters = Number(body.minOrderMeters);
    if (body.isFeatured !== undefined) product.isFeatured = Boolean(body.isFeatured === true || body.isFeatured === "true");
    if (body.isBestSeller !== undefined) product.isBestSeller = Boolean(body.isBestSeller === true || body.isBestSeller === "true");
    if (body.isNewArrival !== undefined) product.isNewArrival = Boolean(body.isNewArrival === true || body.isNewArrival === "true");
    if (body.isSpecialOffer !== undefined) product.isSpecialOffer = Boolean(body.isSpecialOffer === true || body.isSpecialOffer === "true");

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update product", error: error.message });
  }
};

// DELETE /api/products/:id — admin only
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    await product.deleteOne();
    await Review.deleteMany({ product: product._id });
    res.json({ message: "Product removed" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};

// POST /api/products/:id/reviews
export const addProductReview = async (req, res) => {
  try {
    const { rating, comment, city } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating and review comment are required" });
    }

    const review = await Review.create({
      product: product._id,
      user: req.user?._id,
      userName: req.user?.name || req.body.userName || "Verified Customer",
      city: city || "Lahore",
      rating: Number(rating),
      comment: comment.trim(),
      isApproved: true,
    });

    const allReviews = await Review.find({ product: product._id, isApproved: true });
    const avg = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;
    product.rating = Number(avg.toFixed(1));
    product.numReviews = allReviews.length;
    await product.save();

    res.status(201).json({ review, rating: product.rating, numReviews: product.numReviews });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit review", error: error.message });
  }
};

// POST /api/products/upload — admin image upload via Cloudinary
export const uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No image files provided" });
    }
    const urls = req.files.map((file) => file.path);
    res.json({ urls });
  } catch (error) {
    res.status(500).json({ message: "Image upload failed", error: error.message });
  }
};
