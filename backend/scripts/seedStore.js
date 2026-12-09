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
    name: "Cotton",
    slug: "cotton",
    description:
      "Breathable, finely spun Pakistani and Egyptian cotton weaves ideal for everyday elegance and tailored shalwar kameez.",
    image: "/images/fabrics/cotton-ivory.jpg",
    displayOrder: 1,
    isPopular: true,
    subcategories: [
      { name: "Premium Cotton", slug: "premium-cotton" },
      { name: "Egyptian Cotton", slug: "egyptian-cotton" },
      { name: "Poplin", slug: "poplin" },
      { name: "Cambric", slug: "cambric" },
      { name: "Printed Cotton", slug: "printed-cotton" },
      { name: "Plain Cotton", slug: "plain-cotton" },
    ],
  },
  {
    name: "Lawn",
    slug: "lawn",
    description:
      "Featherlight, high-thread-count summer lawn engineered for Pakistan's warm climate with botanical prints and schiffli embroidery.",
    image: "/images/fabrics/lawn-printed.jpg",
    displayOrder: 2,
    isPopular: true,
    subcategories: [
      { name: "Printed Lawn", slug: "printed-lawn" },
      { name: "Embroidered Lawn", slug: "embroidered-lawn" },
      { name: "Digital Printed Lawn", slug: "digital-printed-lawn" },
      { name: "Premium Lawn", slug: "premium-lawn" },
    ],
  },
  {
    name: "Silk",
    slug: "silk",
    description:
      "Lustrous pure silk, raw silk, Korean silk, and heritage Banarsi zari brocades crafted for weddings and formal couture.",
    image: "/images/fabrics/raw-silk.jpg",
    displayOrder: 3,
    isPopular: true,
    subcategories: [
      { name: "Pure Silk", slug: "pure-silk" },
      { name: "Raw Silk", slug: "raw-silk" },
      { name: "Korean Silk", slug: "korean-silk" },
      { name: "Banarsi Silk", slug: "banarsi-silk" },
      { name: "Chiffon Silk", slug: "chiffon-silk" },
      { name: "Organza Silk", slug: "organza-silk" },
    ],
  },
  {
    name: "Chiffon",
    slug: "chiffon",
    description:
      "Sheer, fluid-drape crinkle and pure chiffon fabrics prized for dupattas, formal shirts, and evening ensembles.",
    image: "/images/fabrics/chiffon-ivory.jpg",
    displayOrder: 4,
    isPopular: true,
    subcategories: [
      { name: "Plain", slug: "plain" },
      { name: "Printed", slug: "printed" },
      { name: "Embroidered Chiffon", slug: "embroidered-chiffon" },
    ],
  },
  {
    name: "Khaddar",
    slug: "khaddar",
    description:
      "Hand-loomed cotton khaddar, linen khaddar, and winter khaddar weaves offering warmth without sacrificing refined drape.",
    image: "/images/fabrics/khaddar.jpg",
    displayOrder: 5,
    isPopular: true,
    subcategories: [
      { name: "Cotton Khaddar", slug: "cotton-khaddar" },
      { name: "Linen Khaddar", slug: "linen-khaddar" },
      { name: "Winter Khaddar", slug: "winter-khaddar" },
    ],
  },
  {
    name: "Linen",
    slug: "linen",
    description:
      "Tailored pure flax linen, cotton-linen blends, and printed linen for crisp transitional and resort attire.",
    image: "/images/fabrics/linen.jpg",
    displayOrder: 6,
    isPopular: true,
    subcategories: [
      { name: "Pure Linen", slug: "pure-linen" },
      { name: "Cotton Linen", slug: "cotton-linen" },
      { name: "Printed Linen", slug: "printed-linen" },
    ],
  },
  {
    name: "Velvet",
    slug: "velvet",
    description:
      "Plush 9000-grade micro-silk velvet in plain and embroidered finishes for winter shawls, waistcoats, and luxury formals.",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80",
    displayOrder: 7,
    isPopular: true,
    subcategories: [
      { name: "Plain Velvet", slug: "plain-velvet" },
      { name: "Embroidered Velvet", slug: "embroidered-velvet" },
    ],
  },
  {
    name: "Organza",
    slug: "organza",
    description:
      "Translucent, crisp silk-blend organza engineered to hold sculptural silhouettes, statement sleeves, and festive dupattas.",
    image: "/images/fabrics/organza.jpg",
    displayOrder: 8,
    isPopular: true,
    subcategories: [
      { name: "Plain", slug: "plain" },
      { name: "Embroidered", slug: "embroidered" },
      { name: "Premium Organza", slug: "premium-organza" },
    ],
  },
  {
    name: "Georgette",
    slug: "georgette",
    description:
      "Matte-finish crepe-twist georgette with bouncy, fluid fall ideal for sarees, anarkalis, and evening wear.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80",
    displayOrder: 9,
    isPopular: true,
    subcategories: [
      { name: "Plain", slug: "plain" },
      { name: "Printed", slug: "printed" },
      { name: "Embroidered Georgette", slug: "embroidered-georgette" },
    ],
  },
  {
    name: "Other Fabrics",
    slug: "other-fabrics",
    description:
      "Curated specialty textiles including jacquard, denim, polyester, marina, wool, net, and wash & wear suiting.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=80",
    displayOrder: 10,
    isPopular: true,
    subcategories: [
      { name: "Jacquard", slug: "jacquard" },
      { name: "Denim", slug: "denim" },
      { name: "Polyester", slug: "polyester" },
      { name: "Marina", slug: "marina" },
      { name: "Wool", slug: "wool" },
      { name: "Net", slug: "net" },
      { name: "Wash & Wear", slug: "wash-wear" },
    ],
  },
];

const productsData = [
  {
    name: "Premium Cotton Fabric",
    slug: "premium-cotton-fabric",
    sku: "BF-CTN-001",
    category: "Cotton",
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
      { name: "Ivory Cream", hex: "#F5F0E6", image: "/images/fabrics/cotton-ivory.jpg" },
      { name: "Desert Sand", hex: "#D6C5B3", image: "/images/fabrics/linen.jpg" },
      { name: "Espresso Brown", hex: "#3B281E", image: "/images/fabrics/khaddar.jpg" },
    ],
    images: ["/images/fabrics/cotton-ivory.jpg", "/images/fabrics/linen.jpg"],
    stockMeters: 180,
    isFeatured: true,
    isSpecialOffer: true,
    salesCount: 84,
    popularity: 98,
    rating: 4.9,
  },
  {
    name: "Egyptian Cotton Giza 86",
    slug: "egyptian-cotton-giza-86",
    sku: "BF-CTN-002",
    category: "Cotton",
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
      { name: "Ivory Pearl", hex: "#F5F2EB", image: "/images/fabrics/cotton-ivory.jpg" },
      { name: "Charcoal Mocha", hex: "#382E29", image: "/images/fabrics/khaddar.jpg" },
    ],
    images: ["/images/fabrics/cotton-ivory.jpg", "/images/fabrics/khaddar.jpg"],
    stockMeters: 18,
    isFeatured: false,
    salesCount: 62,
    popularity: 88,
    rating: 4.9,
  },
  {
    name: "Printed Lawn Fabric",
    slug: "printed-lawn-fabric",
    sku: "BF-LWN-003",
    category: "Lawn",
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
      { name: "Sage & Ivory", hex: "#9CAF88", image: "/images/fabrics/lawn-printed.jpg" },
      { name: "Terracotta Rose", hex: "#C87D65", image: "/images/fabrics/lawn-printed.jpg" },
    ],
    images: ["/images/fabrics/lawn-printed.jpg", "/images/fabrics/cotton-ivory.jpg"],
    stockMeters: 140,
    isFeatured: true,
    isSpecialOffer: true,
    salesCount: 79,
    popularity: 95,
    rating: 4.8,
  },
  {
    name: "Embroidered Lawn",
    slug: "embroidered-lawn",
    sku: "BF-LWN-004",
    category: "Lawn",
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
      { name: "Alabaster White", hex: "#F9F8F6", image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80" },
      { name: "Dusty Beige", hex: "#D2BFA9", image: "/images/fabrics/lawn-printed.jpg" },
    ],
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80",
      "/images/fabrics/lawn-printed.jpg",
    ],
    stockMeters: 20,
    isFeatured: true,
    isSpecialOffer: true,
    salesCount: 71,
    popularity: 96,
    rating: 4.9,
  },
  {
    name: "Raw Silk Fabric",
    slug: "raw-silk-fabric",
    sku: "BF-SLK-005",
    category: "Silk",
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
      { name: "Warm Gold", hex: "#C9A24D", image: "/images/fabrics/raw-silk.jpg" },
      { name: "Walnut Brown", hex: "#4E3629", image: "/images/fabrics/raw-silk.jpg" },
    ],
    images: ["/images/fabrics/raw-silk.jpg", "/images/fabrics/chiffon-ivory.jpg"],
    stockMeters: 75,
    isFeatured: true,
    isSpecialOffer: true,
    salesCount: 54,
    popularity: 89,
    rating: 4.9,
  },
  {
    name: "Banarsi Silk Fabric",
    slug: "banarsi-silk-fabric",
    sku: "BF-SLK-006",
    category: "Silk",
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
      { name: "Ivory & Gold", hex: "#E8D8B9", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80" },
      { name: "Antique Bronze", hex: "#B58938", image: "/images/fabrics/raw-silk.jpg" },
    ],
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80",
      "/images/fabrics/raw-silk.jpg",
    ],
    stockMeters: 42,
    isFeatured: true,
    salesCount: 41,
    popularity: 87,
    rating: 5.0,
  },
  {
    name: "Pure Chiffon Fabric",
    slug: "pure-chiffon-fabric",
    sku: "BF-CHF-007",
    category: "Chiffon",
    subcategory: "Plain",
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
      { name: "Champagne Ivory", hex: "#EFE4D4", image: "/images/fabrics/chiffon-ivory.jpg" },
      { name: "Antique Gold", hex: "#C59B27", image: "/images/fabrics/raw-silk.jpg" },
      { name: "Blush Pearl", hex: "#E5C8B0", image: "/images/fabrics/organza.jpg" },
    ],
    images: ["/images/fabrics/chiffon-ivory.jpg", "/images/fabrics/organza.jpg"],
    stockMeters: 95,
    isFeatured: false,
    salesCount: 58,
    popularity: 91,
    rating: 4.9,
  },
  {
    name: "Premium Cotton Khaddar",
    slug: "premium-cotton-khaddar",
    sku: "BF-KHD-008",
    category: "Khaddar",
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
      { name: "Oatmeal Beige", hex: "#DDD2C0", image: "/images/fabrics/khaddar.jpg" },
      { name: "Warm Taupe", hex: "#7D6A5B", image: "/images/fabrics/linen.jpg" },
    ],
    images: ["/images/fabrics/khaddar.jpg", "/images/fabrics/linen.jpg"],
    stockMeters: 160,
    isFeatured: false,
    isSpecialOffer: true,
    salesCount: 67,
    popularity: 92,
    rating: 4.8,
  },
  {
    name: "Pure Flax Linen Fabric",
    slug: "pure-flax-linen-fabric",
    sku: "BF-LIN-009",
    category: "Linen",
    subcategory: "Pure Linen",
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
      { name: "Natural Linen", hex: "#DFD5C5", image: "/images/fabrics/linen.jpg" },
      { name: "Stone Taupe", hex: "#8B7D70", image: "/images/fabrics/khaddar.jpg" },
    ],
    images: ["/images/fabrics/linen.jpg", "/images/fabrics/cotton-ivory.jpg"],
    stockMeters: 110,
    isFeatured: false,
    salesCount: 45,
    popularity: 83,
    rating: 4.7,
  },
  {
    name: "Micro-Silk Plain Velvet",
    slug: "micro-silk-plain-velvet",
    sku: "BF-VLV-010",
    category: "Velvet",
    subcategory: "Plain Velvet",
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
      { name: "Deep Espresso", hex: "#2D1B14", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80" },
      { name: "Emerald Forest", hex: "#1B4332", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1000&q=80" },
    ],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1000&q=80",
    ],
    stockMeters: 64,
    isFeatured: true,
    isSpecialOffer: true,
    salesCount: 38,
    popularity: 85,
    rating: 4.9,
  },
  {
    name: "Premium Silk Organza",
    slug: "premium-silk-organza",
    sku: "BF-ORG-011",
    category: "Organza",
    subcategory: "Premium Organza",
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
      { name: "Pearl Ivory", hex: "#F7F3EC", image: "/images/fabrics/organza.jpg" },
      { name: "Blush Gold", hex: "#E5C8B0", image: "/images/fabrics/chiffon-ivory.jpg" },
    ],
    images: ["/images/fabrics/organza.jpg", "/images/fabrics/chiffon-ivory.jpg"],
    stockMeters: 88,
    isFeatured: false,
    salesCount: 32,
    popularity: 80,
    rating: 4.8,
  },
  {
    name: "Silk Georgette Fabric",
    slug: "silk-georgette-fabric",
    sku: "BF-GEO-012",
    category: "Georgette",
    subcategory: "Plain",
    pricePerMeter: 1750,
    originalPricePerMeter: 2050,
    description:
      "Matte-finish twisted silk georgette with springy, fluid fall. Preferred by designers for flowing anarkalis, flared maxis, and formal sarees.",
    composition: "100% Pure Crepe-Twist Georgette",
    qualityTexture: "Slightly grainy matte crepe with fluid, bouncy drape",
    fabricWidth: "44 inches (1.12 meters)",
    season: "All Season",
    recommendedUses: ["Sarees", "Maxi Dresses", "Formal Dupattas", "Evening Shirts"],
    designsPatterns: ["Matte Crepe", "Solid / Dyeable"],
    colors: [
      { name: "Dusty Rose Beige", hex: "#D6B4A8", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80" },
      { name: "Cream Pearl", hex: "#F5EFE6", image: "/images/fabrics/chiffon-ivory.jpg" },
    ],
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80",
      "/images/fabrics/chiffon-ivory.jpg",
    ],
    stockMeters: 92,
    isFeatured: false,
    isSpecialOffer: true,
    salesCount: 29,
    popularity: 81,
    rating: 4.8,
  },
  {
    name: "Self-Woven Cotton Jacquard",
    slug: "self-woven-cotton-jacquard",
    sku: "BF-OTH-013",
    category: "Other Fabrics",
    subcategory: "Jacquard",
    pricePerMeter: 1850,
    originalPricePerMeter: null,
    description:
      "Architectural loom-woven damask jacquard in breathable mercerized cotton-silk yarns. Creates understated tonal depth for formal kurtas and festive suits.",
    composition: "80% Mercerized Cotton, 20% Silk Jacquard",
    qualityTexture: "Crisp raised damask motif woven directly into the cloth",
    fabricWidth: "54 inches (1.37 meters)",
    season: "All Season",
    recommendedUses: ["Festive Kurtas", "Waistcoats", "Formal Shalwar Kameez"],
    designsPatterns: ["Damask Geometric", "Tonal Self-Weave"],
    colors: [
      { name: "Champagne Ivory", hex: "#EFE7DA", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80" },
      { name: "Warm Sand", hex: "#D2C0AA", image: "/images/fabrics/cotton-ivory.jpg" },
    ],
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80",
      "/images/fabrics/cotton-ivory.jpg",
    ],
    stockMeters: 78,
    isFeatured: true,
    salesCount: 34,
    popularity: 84,
    rating: 4.9,
  },
  {
    name: "Selvedge Twill Denim",
    slug: "selvedge-twill-denim",
    sku: "BF-OTH-014",
    category: "Other Fabrics",
    subcategory: "Denim",
    pricePerMeter: 1550,
    originalPricePerMeter: null,
    description:
      "11oz washed cotton twill denim woven on shuttle looms with clean diagonal grain—ideal for tailored jackets, structured skirts, and bespoke denim trousers.",
    composition: "100% Ring-Spun Cotton Twill Denim",
    qualityTexture: "Structured, durable 3x1 diagonal twill weave",
    fabricWidth: "58 inches (1.47 meters)",
    season: "All Season",
    recommendedUses: ["Denim Jackets", "Trousers", "Overshirts", "Skirts"],
    designsPatterns: ["Diagonal Twill", "Selvedge Edge"],
    colors: [
      { name: "Classic Indigo", hex: "#2B3A4A", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=80" },
      { name: "Ecru Twill", hex: "#EDE6D8", image: "/images/fabrics/linen.jpg" },
    ],
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=80",
      "/images/fabrics/linen.jpg",
    ],
    stockMeters: 120,
    isFeatured: false,
    salesCount: 25,
    popularity: 79,
    rating: 4.7,
  },
  {
    name: "Executive Wash & Wear Suiting",
    slug: "executive-wash-and-wear",
    sku: "BF-OTH-015",
    category: "Other Fabrics",
    subcategory: "Wash & Wear",
    pricePerMeter: 1250,
    originalPricePerMeter: 1450,
    description:
      "Crease-resistant tropical wash & wear suiting with graceful fall and effortless care—crafted for daily office shalwar kameez and formal menswear.",
    composition: "70% Micro-Polyester, 30% Viscose Blend",
    qualityTexture: "Smooth, wrinkle-free drape with soft matte luster",
    fabricWidth: "56 inches (1.42 meters)",
    season: "All Season",
    recommendedUses: ["Men's Shalwar Kameez", "Trousers", "Office Wear"],
    designsPatterns: ["Solid", "Fine Micro-Twill"],
    colors: [
      { name: "Warm Cream", hex: "#F2E9DB", image: "/images/fabrics/cotton-ivory.jpg" },
      { name: "Coffee Brown", hex: "#4A3528", image: "/images/fabrics/khaddar.jpg" },
    ],
    images: ["/images/fabrics/cotton-ivory.jpg", "/images/fabrics/khaddar.jpg"],
    stockMeters: 150,
    isFeatured: false,
    isSpecialOffer: true,
    salesCount: 49,
    popularity: 86,
    rating: 4.8,
  },
];

const seedStore = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    const existingAdmin = await Admin.findOne({ email: "owner@brothersclothes.com" });
    if (!existingAdmin) {
      await Admin.create({
        name: "Brother Fabrics Owner",
        email: "owner@brothersclothes.com",
        password: "changeme123",
      });
    }

    let customer = await User.findOne({ email: "ayesha@brotherfabrics.pk" });
    if (!customer) {
      customer = await User.create({
        name: "Ayesha Siddiqui",
        email: "ayesha@brotherfabrics.pk",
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

    await Category.deleteMany({});
    await Category.insertMany(categoriesData);
    console.log(`Seeded ${categoriesData.length} fabric categories.`);

    await Product.deleteMany({});
    const createdProducts = [];
    for (const item of productsData) {
      const p = await Product.create(item);
      createdProducts.push(p);
    }
    console.log(`Seeded ${createdProducts.length} fabric products.`);

    await Review.deleteMany({});
    await Review.insertMany([
      {
        product: createdProducts[0]._id,
        user: customer._id,
        userName: "Ayesha Siddiqui",
        city: "Lahore",
        rating: 5,
        comment:
          "The Premium Cotton from Brother Fabrics has an exceptional crisp finish—my tailor was genuinely impressed by the weave.",
        isApproved: true,
      },
      {
        product: createdProducts[2]._id,
        userName: "Hina Tariq",
        city: "Karachi",
        rating: 5,
        comment:
          "Ordered 6 meters of Printed Lawn. Colors stayed vibrant after washing and it feels featherlight in Karachi heat.",
        isApproved: true,
      },
      {
        product: createdProducts[4]._id,
        userName: "Zainab Malik",
        city: "Islamabad",
        rating: 5,
        comment:
          "Authentic Raw Silk with rich slub texture. Delivered within 3 days via Cash on Delivery.",
        isApproved: true,
      },
      {
        product: createdProducts[5]._id,
        userName: "Mehwish Raza",
        city: "Multan",
        rating: 5,
        comment: "Bought Banarsi Silk for my sister's mehndi. The zari work is heirloom quality.",
        isApproved: true,
      },
    ]);

    await Order.deleteMany({});
    const now = new Date();
    const monthsAgo = (m) => {
      const d = new Date(now);
      d.setMonth(d.getMonth() - m);
      return d;
    };

    await Order.insertMany([
      {
        orderNumber: "BF-2026-104210",
        user: customer._id,
        customerEmail: customer.email,
        items: [
          {
            product: createdProducts[0]._id,
            name: createdProducts[0].name,
            slug: createdProducts[0].slug,
            image: createdProducts[0].images[0],
            color: "Ivory Cream",
            meters: 10,
            pricePerMeter: 850,
            lineTotal: 8500,
          },
          {
            product: createdProducts[6]._id,
            name: createdProducts[6].name,
            slug: createdProducts[6].slug,
            image: createdProducts[6].images[0],
            color: "Champagne Ivory",
            meters: 4,
            pricePerMeter: 1500,
            lineTotal: 6000,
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
        subtotal: 14500,
        shippingFee: 0,
        totalAmount: 14500,
        status: "Delivered",
        statusHistory: [
          { status: "Pending", note: "Order placed" },
          { status: "Delivered", note: "Delivered to Lahore" },
        ],
        createdAt: monthsAgo(2),
      },
      {
        orderNumber: "BF-2026-104892",
        user: customer._id,
        customerEmail: customer.email,
        items: [
          {
            product: createdProducts[2]._id,
            name: createdProducts[2].name,
            slug: createdProducts[2].slug,
            image: createdProducts[2].images[0],
            color: "Sage & Ivory",
            meters: 8,
            pricePerMeter: 1200,
            lineTotal: 9600,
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
        subtotal: 9600,
        shippingFee: 0,
        totalAmount: 9600,
        status: "Shipped",
        statusHistory: [
          { status: "Pending", note: "Order placed" },
          { status: "Shipped", note: "Dispatched via TCS" },
        ],
        createdAt: monthsAgo(1),
      },
      {
        orderNumber: "BF-2026-105310",
        customerEmail: "hamza.khan@example.pk",
        items: [
          {
            product: createdProducts[7]._id,
            name: createdProducts[7].name,
            slug: createdProducts[7].slug,
            image: createdProducts[7].images[0],
            color: "Oatmeal Beige",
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
    ]);

    await SiteSettings.deleteMany({});
    await SiteSettings.create({
      storeName: "Brother Fabrics",
      tagline: "Finest Unstitched Pakistani & Imported Fabrics Since 1988",
      banners: [
        {
          title: "Heirloom Weaves, Tailored By The Meter",
          subtitle:
            "Explore mercerized Egyptian cottons, hand-loomed khaddar, and pure Banarsi silks—cut to your exact meterage and delivered across Pakistan.",
          badge: "Brother Fabrics 2026",
          ctaText: "Explore The Looms",
          ctaLink: "/shop",
          image: "/images/fabrics/cotton-ivory.jpg",
          isActive: true,
        },
        {
          title: "Festive Silk & Zari Editions",
          subtitle:
            "Lustrous Raw Silk, Pure Crinkle Chiffon, and Silk Organza curated for weddings and seasonal celebrations.",
          badge: "Festive Edit",
          ctaText: "Explore Silk Fabrics",
          ctaLink: "/category/silk",
          image: "/images/fabrics/raw-silk.jpg",
          isActive: true,
        },
      ],
      offers: [
        {
          title: "Summer Lawn & Cotton Privilege",
          description:
            "Save up to 17% per meter on Premium Cotton, Printed Lawn, and Embroidered Lawn cuts.",
          code: "BROTHER15",
          discountText: "Up to 17% Off",
          badge: "Seasonal Offer",
          link: "/shop?specialOffer=true",
          isActive: true,
        },
        {
          title: "Complimentary Nationwide Delivery",
          description:
            "Enjoy free Cash on Delivery across Karachi, Lahore, Islamabad, and 120+ cities on orders over Rs. 5,000.",
          code: "FREE5K",
          discountText: "Free Shipping",
          badge: "Store Benefit",
          link: "/shop",
          isActive: true,
        },
      ],
      contactInfo: {
        address: "Plot 14-B, Tariq Road Cloth Market, PECHS Block 2, Karachi, Pakistan",
        phone: "+92 21 3453 8890",
        whatsapp: "+92 300 824 5590",
        email: "care@brotherfabrics.pk",
        hours: "Mon – Sat: 10:00 AM – 9:30 PM | Sun: 2:00 PM – 8:00 PM",
        googleMapsEmbedUrl:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.634!2d67.0583!3d24.8732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e9f!2sTariq%20Road%20Karachi!5e0!3m2!1sen!2spk!4v1700000000000",
      },
    });

    console.log("Brother Fabrics store seeded successfully with 10 categories & 15 fabrics!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedStore();
