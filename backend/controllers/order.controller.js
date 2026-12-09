import Order from "../models/Order.model.js";
import Product from "../models/Product.model.js";

const FREE_SHIPPING_THRESHOLD = 5000;
const STANDARD_SHIPPING_FEE = 250;

// POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, customerEmail, notes } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }
    if (
      !shippingAddress?.fullName ||
      !shippingAddress?.phone ||
      !shippingAddress?.street ||
      !shippingAddress?.city ||
      !shippingAddress?.province
    ) {
      return res.status(400).json({ message: "Complete shipping address is required" });
    }

    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId || item.product);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.name || item.productId}` });
      }
      const meters = Number(item.meters);
      if (!meters || meters < product.minOrderMeters) {
        return res.status(400).json({
          message: `Minimum order for ${product.name} is ${product.minOrderMeters} meters`,
        });
      }
      if (product.stockMeters < meters) {
        return res.status(400).json({
          message: `Only ${product.stockMeters} meters left in stock for ${product.name}`,
        });
      }

      const lineTotal = Math.round(product.pricePerMeter * meters);
      subtotal += lineTotal;

      verifiedItems.push({
        product: product._id,
        name: product.name,
        slug: product.slug,
        image: item.image || product.images[0] || product.colors[0]?.image || "",
        color: item.color || product.colors[0]?.name || "Standard",
        meters,
        pricePerMeter: product.pricePerMeter,
        lineTotal,
      });

      product.stockMeters -= meters;
      product.salesCount = (product.salesCount || 0) + meters;
      product.popularity += Math.ceil(meters);
      await product.save();
    }

    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const totalAmount = subtotal + shippingFee;
    const orderNumber = `BF-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await Order.create({
      orderNumber,
      user: req.user?._id || undefined,
      customerEmail: req.user?.email || customerEmail || "guest@brotherfabrics.pk",
      items: verifiedItems,
      shippingAddress,
      paymentMethod: paymentMethod || "Cash on Delivery",
      subtotal,
      shippingFee,
      totalAmount,
      status: "Pending",
      notes: notes || "",
      statusHistory: [{ status: "Pending", note: "Order placed successfully" }],
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

// GET /api/orders/my-orders — authenticated customer
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ user: req.user._id }, { customerEmail: req.user.email }],
    }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

// GET /api/orders/track/:orderNumber — public order tracking
export const trackOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      orderNumber: req.params.orderNumber.trim().toUpperCase(),
    });
    if (!order) return res.status(404).json({ message: "No order found with this Order Number" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to track order", error: error.message });
  }
};

// GET /api/orders — admin
export const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status && status !== "All" ? { status } : {};
    const orders = await Order.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

// PUT /api/orders/:id/status — admin
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const prevStatus = order.status;
    order.status = status;
    order.statusHistory.push({
      status,
      note: note || `Order marked as ${status}`,
    });

    // Restore stock if cancelled or returned from an active status
    if (
      (status === "Cancelled" || status === "Returned") &&
      prevStatus !== "Cancelled" &&
      prevStatus !== "Returned"
    ) {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stockMeters: item.meters },
        });
      }
    }

    const updated = await order.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status", error: error.message });
  }
};
