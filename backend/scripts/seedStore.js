import mongoose from "mongoose";
import dotenv from "dotenv";
import Admin from "../models/Admin.model.js";
import User from "../models/User.model.js";
import Category from "../models/Category.model.js";
import Product from "../models/Product.model.js";
import Review from "../models/Review.model.js";
import Order from "../models/Order.model.js";
import SiteSettings from "../models/SiteSettings.model.js";

dotenv.config();

const categoriesData = [
  {
    name: "Cotton Fabrics",
    slug: "cotton-fabrics",
    description: "Breathable, finely spun Pakistani and Egyptian cotton weaves ideal for everyday elegance and tailored shalwar kameez.",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80",
    displayOrder: 1,
    isPopular: true,
    subcategories: [
      { name: "Premium Cotton", slug: "premium-cotton" },
      { name: "Lawn Cotton", slug: "lawn-cotton" },
      { name: "Cambric Cotton", slug: "cambric-cotton" },
      { name: "Egyptian Cotton", slug: "egyptian-cotton" },
      { name: "Cotton Poplin", slug: "cotton-poplin" },
      { name: "Printed Cotton", slug: "printed-cotton" },
      { name: "Plain Cotton", slug: "plain-cotton" },
    ],
  },
  {
    name: "Lawn Fabrics",
    slug: "lawn-fabrics",
    description: "Featherlight, high-thread-count summer lawn engineered for Pakistan's warm climate with vibrant digital and embroidered finishes.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
    displayOrder: 2,
    isPopular: true,
    subcategories: [
      { name: "Printed Lawn", slug: "printed-lawn" },
      { name: "Embroidered Lawn", slug: "embroidered-lawn" },
      { name: "Digital Printed Lawn", slug: "digital-printed-lawn" },
      { name: "Premium Lawn", slug: "premium-lawn" },
      { name: "Summer Lawn", slug: "summer-lawn" },
    ],
  },
  {
    name: "Silk Fabrics",
    slug: "silk-fabrics",
    description: "Lustrous pure silk, raw silk, and heritage Banarsi weaves crafted for festive occasions, bridals, and formal couture.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    displayOrder: 3,
    isPopular: true,
    subcategories: [
      { name: "Pure Silk", slug: "pure-silk" },
      { name: "Raw Silk", slug: "raw-silk" },
      { name: "Chiffon Silk", slug: "chiffon-silk" },
      { name: "Korean Silk", slug: "korean-silk" },
      { name: "Banarsi Silk", slug: "banarsi-silk" },
      { name: "Organza Silk", slug: "organza-silk" },
    ],
  },
  {
    name: "Chiffon Fabrics",
    slug: "chiffon-fabrics",
    description: "Sheer, fluid-drape crinkle and pure chiffon fabrics prized for dupattas, formal shirts, and evening ensembles.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
    displayOrder: 4,
    isPopular: true,
    subcategories: [
      { name: "Plain Chiffon", slug: "plain-chiffon" },
      { name: "Printed Chiffon", slug: "printed-chiffon" },
      { name: "Embroidered Chiffon", slug: "embroidered-chiffon" },
      { name: "Premium Chiffon", slug: "premium-chiffon" },
    ],
  },
  {
    name: "Khaddar & Winter Fabrics",
    slug: "khaddar-winter-fabrics",
    description: "Hand-loomed khaddar, brushed marina, and fine wool blends offering warmth without sacrificing refined drape.",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80",
    displayOrder: 5,
    isPopular: true,
    subcategories: [
      { name: "Cotton Khaddar", slug: "cotton-khaddar" },
      { name: "Linen Khaddar", slug: "linen-khaddar" },
      { name: "Wool Fabric", slug: "wool-fabric" },
      { name: "Winter Collection", slug: "winter-collection" },
      { name: "Marina Fabric", slug: "marina-fabric" },
    ],
  },
  {
    name: "Other Fabrics",
    slug: "other-fabrics",
    description: "Curated specialty textiles including velvet, organza, linen, jacquard, net, and wash & wear suiting.",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
    displayOrder: 6,
    isPopular: true,
    subcategories: [
      { name: "Linen", slug: "linen" },
      { name: "Velvet", slug: "velvet" },
      { name: "Georgette", slug: "georgette" },
      { name: "Organza", slug: "organza" },
      { name: "Net Fabric", slug: "net-fabric" },
      { name: "Denim", slug: "denim" },
      { name: "Polyester", slug: "polyester" },
      { name: "Jacquard", slug: "jacquard" },
      { name: "Cambric", slug: "cambric" },
      { name: "Wash & Wear", slug: "wash-wear" },
    ],
  },
];

const productsData = [
  {
    name: "Premium Cotton Fabric",
    slug: "premium-cotton-fabric",
    sku: "ZL-CTN-001",
    category: "Cotton Fabrics",
    subcategory: "Premium Cotton",
    pricePerMeter: 850,
    originalPricePerMeter: 1000,
    description:
      "Milled from long-staple Pakistani cotton yarns and mercerized for a soft, crisp luster. Ideal for breathable summer Shalwar Kameez, kurta sets, and bespoke everyday tailoring.",
    composition: "100% Long-Staple Mercerized Cotton",
    qualityTexture: "Crisp yet supple plain weave with natural breathability",
    fabricWidth: "56 inches (1.42 meters)",
    season: "Summer",
    recommendedUses: ["Shalwar Kameez", "Men's Kurta", "Shirts", "Trousers"],
    designsPatterns: ["Solid / Plain", "Subtle Selvedge"],
    colors: [
      { name: "Ivory Cream", hex: "#F5F0E6", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80" },
      { name: "Desert Sand", hex: "#D6C5B3", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80" },
      { name: "Espresso Brown", hex: "#3B281E", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 180,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isSpecialOffer: true,
    popularity: 98,
    rating: 4.9,
  },
  {
    name: "Printed Lawn Fabric",
    slug: "printed-lawn-fabric",
    sku: "ZL-LWN-002",
    category: "Lawn Fabrics",
    subcategory: "Printed Lawn",
    pricePerMeter: 1200,
    originalPricePerMeter: 1450,
    description:
      "Ultra-fine 90x88 thread count summer lawn featuring heritage Mughal botanical motifs printed with colorfast reactive dyes.",
    composition: "100% Combed Cotton Lawn (90x88)",
    qualityTexture: "Featherlight, cool-touch, airy summer drape",
    fabricWidth: "44 inches (1.12 meters)",
    season: "Summer",
    recommendedUses: ["Shalwar Kameez", "Summer Dresses", "Dupattas", "Tunics"],
    designsPatterns: ["Botanical Floral", "Heritage Paisley"],
    colors: [
      { name: "Sage & Ivory", hex: "#9CAF88", image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80" },
      { name: "Terracotta Rose", hex: "#C87D65", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 140,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    isSpecialOffer: true,
    popularity: 95,
    rating: 4.8,
  },
  {
    name: "Pure Chiffon Fabric",
    slug: "pure-chiffon-fabric",
    sku: "ZL-CHF-003",
    category: "Chiffon Fabrics",
    subcategory: "Premium Chiffon",
    pricePerMeter: 1500,
    originalPricePerMeter: null,
    description:
      "Graceful, softly textured pure crinkle chiffon with effortless fluidity. Perfect for formal dupattas, layered evening shirts, and festive wear.",
    composition: "100% High-Twist Pure Chiffon",
    qualityTexture: "Sheer, lightly pebbled crinkle with fluid movement",
    fabricWidth: "45 inches (1.14 meters)",
    season: "All Season",
    recommendedUses: ["Dupattas", "Formal Dresses", "Sarees", "Evening Shirts"],
    designsPatterns: ["Solid / Dyeable", "Soft Crinkle"],
    colors: [
      { name: "Champagne Ivory", hex: "#EFE4D4", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80" },
      { name: "Antique Gold", hex: "#C59B27", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80" },
      { name: "Deep Maroon", hex: "#5B1E24", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 95,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isSpecialOffer: false,
    popularity: 91,
    rating: 4.9,
  },
  {
    name: "Raw Silk Fabric",
    slug: "raw-silk-fabric",
    sku: "ZL-SLK-004",
    category: "Silk Fabrics",
    subcategory: "Raw Silk",
    pricePerMeter: 2200,
    originalPricePerMeter: 2500,
    description:
      "Richly slubbed pure raw silk with architectural body and understated matte sheen—favored by Pakistani couture houses for bridal trousers, jackets, and formal shirts.",
    composition: "100% Pure Mulberry Raw Silk",
    qualityTexture: "Structured hand-feel with natural slub texture",
    fabricWidth: "44 inches (1.12 meters)",
    season: "All Season",
    recommendedUses: ["Formal Shirts", "Bridal Trousers", "Sherwani", "Dresses"],
    designsPatterns: ["Natural Slub Weave", "Solid"],
    colors: [
      { name: "Warm Gold", hex: "#C9A24D", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80" },
      { name: "Walnut Brown", hex: "#4E3629", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 75,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    isSpecialOffer: true,
    popularity: 89,
    rating: 4.9,
  },
  {
    name: "Banarsi Silk Fabric",
    slug: "banarsi-silk-fabric",
    sku: "ZL-SLK-005",
    category: "Silk Fabrics",
    subcategory: "Banarsi Silk",
    pricePerMeter: 3500,
    originalPricePerMeter: null,
    description:
      "Heirloom zari-woven Banarsi silk brocade featuring intricate metallic gold floral jaal motifs. Designed for weddings, mehndi, and formal festive ensembles.",
    composition: "Pure Silk with Zari Metallic Thread",
    qualityTexture: "Rich jacquard brocade with luminous gold zari",
    fabricWidth: "44 inches (1.12 meters)",
    season: "All Season",
    recommendedUses: ["Bridal Lehenga", "Formal Dupattas", "Sherwani", "Festive Wear"],
    designsPatterns: ["Zari Floral Jaal", "Heritage Brocade"],
    colors: [
      { name: "Ivory & Gold", hex: "#E8D8B9", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80" },
      { name: "Crimson & Gold", hex: "#7A1C1C", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 42,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isSpecialOffer: false,
    popularity: 87,
    rating: 5.0,
  },
  {
    name: "Premium Khaddar",
    slug: "premium-khaddar",
    sku: "ZL-KHD-006",
    category: "Khaddar & Winter Fabrics",
    subcategory: "Cotton Khaddar",
    pricePerMeter: 1100,
    originalPricePerMeter: 1300,
    description:
      "Authentically spun winter cotton khaddar with a cozy, soft-brushed finish that keeps warmth locked in while remaining breathable indoors.",
    composition: "100% Hand-Spun Winter Cotton Khaddar",
    qualityTexture: "Warm, medium-weight slubbed winter weave",
    fabricWidth: "54 inches (1.37 meters)",
    season: "Winter",
    recommendedUses: ["Winter Shalwar Kameez", "Kurtas", "Shawls", "Trousers"],
    designsPatterns: ["Self-Textured", "Solid"],
    colors: [
      { name: "Oatmeal Beige", hex: "#DDD2C0", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" },
      { name: "Dark Roast", hex: "#2C1E16", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 160,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isSpecialOffer: true,
    popularity: 92,
    rating: 4.8,
  },
  {
    name: "Velvet Fabric",
    slug: "velvet-fabric",
    sku: "ZL-OTH-007",
    category: "Other Fabrics",
    subcategory: "Velvet",
    pricePerMeter: 2800,
    originalPricePerMeter: 3200,
    description:
      "Plush 9000-microsilk winter velvet with a dense, lustrous pile that catches evening light effortlessly. Ideal for winter formal shawls, waistcoats, and luxury dresses.",
    composition: "Micro-Silk Viscose Velvet (9000 Grade)",
    qualityTexture: "Dense, ultra-soft plush pile with deep sheen",
    fabricWidth: "44 inches (1.12 meters)",
    season: "Winter",
    recommendedUses: ["Winter Formals", "Shawls", "Waistcoats", "Evening Gowns"],
    designsPatterns: ["Solid Plush Pile"],
    colors: [
      { name: "Deep Espresso", hex: "#2D1B14", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80" },
      { name: "Emerald Forest", hex: "#1B4332", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 64,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isSpecialOffer: true,
    popularity: 85,
    rating: 4.9,
  },
  {
    name: "Linen Fabric",
    slug: "linen-fabric",
    sku: "ZL-OTH-008",
    category: "Other Fabrics",
    subcategory: "Linen",
    pricePerMeter: 1400,
    originalPricePerMeter: null,
    description:
      "Tailored mid-weight European-style linen with natural slub character and relaxed drape. Breathable for transitional weather and crisp resort or office attire.",
    composition: "100% Pure Flax Linen",
    qualityTexture: "Crisp organic slub weave that softens with every wash",
    fabricWidth: "56 inches (1.42 meters)",
    season: "All Season",
    recommendedUses: ["Shirts", "Trousers", "Shalwar Kameez", "Summer Suits"],
    designsPatterns: ["Natural Flax Weave"],
    colors: [
      { name: "Natural Linen", hex: "#DFD5C5", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80" },
      { name: "Stone Taupe", hex: "#8B7D70", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 110,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    isSpecialOffer: false,
    popularity: 83,
    rating: 4.7,
  },
  {
    name: "Organza Fabric",
    slug: "organza-fabric",
    sku: "ZL-OTH-009",
    category: "Other Fabrics",
    subcategory: "Organza",
    pricePerMeter: 1900,
    originalPricePerMeter: null,
    description:
      "Translucent, crisp silk-blend organza engineered to hold sculptural silhouettes, statement sleeves, and embroidered festive dupattas.",
    composition: "Silk-Blend Sheer Organza",
    qualityTexture: "Crisp, luminous, structured sheer finish",
    fabricWidth: "45 inches (1.14 meters)",
    season: "All Season",
    recommendedUses: ["Dupattas", "Overlays", "Formal Sleeves", "Bridal Wear"],
    designsPatterns: ["Luminous Sheer"],
    colors: [
      { name: "Pearl Ivory", hex: "#F7F3EC", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80" },
      { name: "Blush Gold", hex: "#E5C8B0", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 88,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isSpecialOffer: false,
    popularity: 80,
    rating: 4.8,
  },
  {
    name: "Embroidered Lawn",
    slug: "embroidered-lawn",
    sku: "ZL-LWN-010",
    category: "Lawn Fabrics",
    subcategory: "Embroidered Lawn",
    pricePerMeter: 2500,
    originalPricePerMeter: 2900,
    description:
      "Intricate schiffli and resham thread embroidery on ultra-soft combed summer lawn. Elevates daytime Eid and festive gatherings with breathable grace.",
    composition: "100% Combed Cotton Lawn with Resham Embroidery",
    qualityTexture: "Soft, breathable base with raised artisanal threadwork",
    fabricWidth: "44 inches (1.12 meters)",
    season: "Summer",
    recommendedUses: ["Festive Shalwar Kameez", "Eid Dresses", "Kurtis"],
    designsPatterns: ["Schiffli Floral", "Chikankari Border"],
    colors: [
      { name: "Alabaster White", hex: "#F9F8F6", image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80" },
      { name: "Dusty Beige", hex: "#D2BFA9", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 20, // Low stock for admin dashboard demo!
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    isSpecialOffer: true,
    popularity: 96,
    rating: 4.9,
  },
  {
    name: "Egyptian Cotton Giza 86",
    slug: "egyptian-cotton-giza-86",
    sku: "ZL-CTN-011",
    category: "Cotton Fabrics",
    subcategory: "Egyptian Cotton",
    pricePerMeter: 1650,
    originalPricePerMeter: null,
    description:
      "Extra-long-staple Giza Egyptian cotton with unmatched smoothness and wrinkle resistance for executive menswear and luxury shalwar kameez.",
    composition: "100% Giza Egyptian Cotton",
    qualityTexture: "Silky-smooth, high-density sateen-touch weave",
    fabricWidth: "58 inches (1.47 meters)",
    season: "All Season",
    recommendedUses: ["Men's Shalwar Kameez", "Dress Shirts", "Waistcoats"],
    designsPatterns: ["Solid / Satin Selvedge"],
    colors: [
      { name: "Ivory Pearl", hex: "#F5F2EB", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80" },
      { name: "Charcoal Mocha", hex: "#382E29", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 18, // Low stock for admin alert!
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isSpecialOffer: false,
    popularity: 86,
    rating: 4.9,
  },
  {
    name: "Marina Winter Fabric",
    slug: "marina-winter-fabric",
    sku: "ZL-KHD-012",
    category: "Khaddar & Winter Fabrics",
    subcategory: "Marina Fabric",
    pricePerMeter: 1350,
    originalPricePerMeter: 1550,
    description:
      "Fine wool-touch Marina fabric with a buttery brushed interior and smooth outer drape—tailored for Pakistani winters.",
    composition: "Viscose-Wool Winter Blend",
    qualityTexture: "Velvety-soft, warm, non-bulky winter drape",
    fabricWidth: "54 inches (1.37 meters)",
    season: "Winter",
    recommendedUses: ["Winter Dresses", "Shalwar Kameez", "Co-ord Sets"],
    designsPatterns: ["Solid", "Subtle Twill"],
    colors: [
      { name: "Camel Tan", hex: "#B89778", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" },
      { name: "Midnight Espresso", hex: "#261B15", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80",
    ],
    stockMeters: 105,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isSpecialOffer: true,
    popularity: 82,
    rating: 4.7,
  },
];

const seedStore = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    // 1. Admin
    const existingAdmin = await Admin.findOne({ email: "owner@brothersclothes.com" });
    if (!existingAdmin) {
      await Admin.create({
        name: "Store Owner",
        email: "owner@brothersclothes.com",
        password: "changeme123",
      });
    }

    // 2. Sample Customer
    let customer = await User.findOne({ email: "ayesha@zariandloom.pk" });
    if (!customer) {
      customer = await User.create({
        name: "Ayesha Siddiqui",
        email: "ayesha@zariandloom.pk",
        password: "password123",
        phone: "+92 321 4458920",
        role: "customer",
        addresses: [
          {
            label: "Home",
            fullName: "Ayesha Siddiqui",
            phone: "+92 321 4458920",
            street: "House 42-A, Gulberg III",
            city: "Lahore",
            province: "Punjab",
            postalCode: "54660",
            isDefault: true,
          },
        ],
      });
    }

    // 3. Categories
    await Category.deleteMany({});
    await Category.insertMany(categoriesData);
    console.log(`Seeded ${categoriesData.length} fabric categories.`);

    // 4. Products
    await Product.deleteMany({});
    const createdProducts = [];
    for (const item of productsData) {
      const p = await Product.create(item);
      createdProducts.push(p);
    }
    console.log(`Seeded ${createdProducts.length} fabric products.`);

    // 5. Reviews
    await Review.deleteMany({});
    const sampleReviews = [
      {
        product: createdProducts[0]._id,
        user: customer._id,
        userName: "Ayesha Siddiqui",
        city: "Lahore",
        rating: 5,
        comment: "The Premium Cotton has an exceptional crisp finish—my tailor was genuinely impressed by the weave.",
        isApproved: true,
      },
      {
        product: createdProducts[1]._id,
        userName: "Hina Tariq",
        city: "Karachi",
        rating: 5,
        comment: "Ordered 6 meters of Printed Lawn. Colors stayed vibrant after washing and it feels featherlight in Karachi heat.",
        isApproved: true,
      },
      {
        product: createdProducts[3]._id,
        userName: "Zainab Malik",
        city: "Islamabad",
        rating: 5,
        comment: "Authentic Raw Silk with rich slub texture. Delivered within 3 days via Cash on Delivery.",
        isApproved: true,
      },
      {
        product: createdProducts[4]._id,
        userName: "Mehwish Raza",
        city: "Multan",
        rating: 5,
        comment: "Bought Banarsi Silk for my sister's mehndi. The zari work is heirloom quality.",
        isApproved: true,
      },
    ];
    await Review.insertMany(sampleReviews);

    // 6. Sample Orders (for Admin Dashboard charts & order tracking demo)
    await Order.deleteMany({});
    const now = new Date();
    const monthsAgo = (m) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - m);
      return d;
    };

    const sampleOrders = [
      {
        orderNumber: "ZL-2026-104210",
        user: customer._id,
        customerEmail: customer.email,
        items: [
          {
            product: createdProducts[0]._id,
            name: createdProducts[0].name,
            slug: createdProducts[0].slug,
            image: createdProducts[0].images[0],
            color: "Ivory Cream",
            meters: 5,
            pricePerMeter: 850,
            lineTotal: 4250,
          },
          {
            product: createdProducts[2]._id,
            name: createdProducts[2].name,
            slug: createdProducts[2].slug,
            image: createdProducts[2].images[0],
            color: "Champagne Ivory",
            meters: 2.5,
            pricePerMeter: 1500,
            lineTotal: 3750,
          },
        ],
        shippingAddress: {
          fullName: "Ayesha Siddiqui",
          phone: "+92 321 4458920",
          street: "House 42-A, Gulberg III",
          city: "Lahore",
          province: "Punjab",
          postalCode: "54660",
        },
        paymentMethod: "Cash on Delivery",
        subtotal: 8000,
        shippingFee: 0,
        totalAmount: 8000,
        status: "Delivered",
        statusHistory: [{ status: "Pending", note: "Order placed" }, { status: "Delivered", note: "Delivered to Lahore" }],
        createdAt: monthsAgo(2),
      },
      {
        orderNumber: "ZL-2026-104892",
        user: customer._id,
        customerEmail: customer.email,
        items: [
          {
            product: createdProducts[4]._id,
            name: createdProducts[4].name,
            slug: createdProducts[4].slug,
            image: createdProducts[4].images[0],
            color: "Ivory & Gold",
            meters: 4,
            pricePerMeter: 3500,
            lineTotal: 14000,
          },
        ],
        shippingAddress: {
          fullName: "Ayesha Siddiqui",
          phone: "+92 321 4458920",
          street: "House 42-A, Gulberg III",
          city: "Lahore",
          province: "Punjab",
          postalCode: "54660",
        },
        paymentMethod: "Cash on Delivery",
        subtotal: 14000,
        shippingFee: 0,
        totalAmount: 14000,
        status: "Shipped",
        statusHistory: [{ status: "Pending", note: "Order placed" }, { status: "Shipped", note: "Dispatched via TCS" }],
        createdAt: monthsAgo(1),
      },
      {
        orderNumber: "ZL-2026-105310",
        customerEmail: "hamza.khan@example.pk",
        items: [
          {
            product: createdProducts[5]._id,
            name: createdProducts[5].name,
            slug: createdProducts[5].slug,
            image: createdProducts[5].images[0],
            color: "Dark Roast",
            meters: 8,
            pricePerMeter: 1100,
            lineTotal: 8800,
          },
        ],
        shippingAddress: {
          fullName: "Hamza Khan",
          phone: "+92 300 9123456",
          street: "Street 12, F-7/2",
          city: "Islamabad",
          province: "ICT",
          postalCode: "44000",
        },
        paymentMethod: "Cash on Delivery",
        subtotal: 8800,
        shippingFee: 0,
        totalAmount: 8800,
        status: "Pending",
        statusHistory: [{ status: "Pending", note: "Order placed" }],
        createdAt: now,
      },
    ];
    await Order.insertMany(sampleOrders);

    // 7. Site Settings
    await SiteSettings.deleteMany({});
    await SiteSettings.create({
      storeName: "Zari & Loom Textile House",
      tagline: "Finest Unstitched Pakistani & Imported Fabrics Since 1988",
      banners: [
        {
          title: "Heirloom Weaves, Tailored By The Meter",
          subtitle:
            "Explore mercerized Egyptian cottons, hand-loomed khaddar, and pure Banarsi silks—cut to your exact meterage and delivered across Pakistan.",
          badge: "Signature Collection 2026",
          ctaText: "Shop All Fabrics",
          ctaLink: "/shop",
          image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=85",
          isActive: true,
        },
        {
          title: "Festive Silk & Zari Editions",
          subtitle:
            "Lustrous Raw Silk, Pure Crinkle Chiffon, and Banarsi brocades curated for weddings and seasonal celebrations.",
          badge: "Festive Edit",
          ctaText: "Explore Silk Fabrics",
          ctaLink: "/category/silk-fabrics",
          image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85",
          isActive: true,
        },
      ],
      offers: [
        {
          title: "Summer Lawn & Cotton Privilege",
          description: "Save up to 17% per meter on Premium Cotton, Printed Lawn, and Embroidered Lawn cuts.",
          code: "LOOM15",
          discountText: "Up to 17% Off",
          badge: "Seasonal Offer",
          link: "/shop?specialOffer=true",
          isActive: true,
        },
        {
          title: "Complimentary Nationwide Delivery",
          description: "Enjoy free Cash on Delivery across Karachi, Lahore, Islamabad, and 120+ cities on orders over Rs. 5,000.",
          code: "FREE5K",
          discountText: "Free Shipping",
          badge: "Store Benefit",
          link: "/shop",
          isActive: true,
        },
      ],
    });

    console.log("Store seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedStore();
