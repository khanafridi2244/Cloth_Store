export interface ColorVariant {
  _id?: string;
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  sku?: string;
  description: string;
  category: string;
  subcategory?: string;
  pricePerMeter: number;
  originalPricePerMeter?: number | null;
  discountPercent?: number;
  composition: string;
  qualityTexture: string;
  fabricWidth: string;
  season: "Summer" | "Winter" | "All Season";
  recommendedUses: string[];
  designsPatterns: string[];
  colors: ColorVariant[];
  images: string[];
  stockMeters: number;
  minOrderMeters: number;
  inStock: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isSpecialOffer: boolean;
  popularity: number;
  rating: number;
  numReviews: number;
  createdAt?: string;
}

export interface Subcategory {
  _id?: string;
  name: string;
  slug: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  subcategories: Subcategory[];
  displayOrder: number;
  isPopular: boolean;
  productCount?: number;
}

export interface Review {
  _id: string;
  product: string | { _id: string; name: string; slug: string };
  user?: string;
  userName: string;
  city?: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

export interface Address {
  _id?: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  province: string;
  postalCode?: string;
  isDefault?: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: "customer" | "admin";
  addresses: Address[];
  wishlist: Product[] | string[];
  token?: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  color: string;
  pricePerMeter: number;
  meters: number;
  stockMeters: number;
  minOrderMeters: number;
}

export interface OrderItem {
  product: string;
  name: string;
  slug: string;
  image: string;
  color: string;
  meters: number;
  pricePerMeter: number;
  lineTotal: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user?: string | { _id: string; name: string; email: string; phone?: string };
  customerEmail: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: "Cash on Delivery" | "Bank Transfer";
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Returned";
  notes?: string;
  statusHistory: { status: string; note: string; updatedAt: string }[];
  createdAt: string;
}

export interface Banner {
  _id?: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  isActive: boolean;
}

export interface Offer {
  _id?: string;
  title: string;
  description: string;
  code: string;
  discountText: string;
  badge: string;
  link: string;
  isActive: boolean;
}

export interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  googleMapsEmbedUrl: string;
}

export interface SiteData {
  storeName: string;
  tagline: string;
  banners: Banner[];
  offers: Offer[];
  contactInfo: ContactInfo;
  testimonials: Review[];
}
