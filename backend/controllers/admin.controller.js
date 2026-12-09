import Admin from "../models/Admin.model.js";
import User from "../models/User.model.js";
import Order from "../models/Order.model.js";
import Product from "../models/Product.model.js";
import generateToken from "../utils/generateToken.js";

// POST /api/admin/login
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email?.toLowerCase().trim();

    let account = await Admin.findOne({ email: normalizedEmail });
    if (account && (await account.matchPassword(password))) {
      return res.json({
        _id: account._id,
        name: account.name,
        email: account.email,
        role: "admin",
        token: generateToken(account._id),
      });
    }

    const userAdmin = await User.findOne({ email: normalizedEmail, role: "admin" });
    if (userAdmin && (await userAdmin.matchPassword(password))) {
      return res.json({
        _id: userAdmin._id,
        name: userAdmin.name,
        email: userAdmin.email,
        role: "admin",
        token: generateToken(userAdmin._id),
      });
    }

    return res.status(401).json({ message: "Invalid admin email or password" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET /api/admin/dashboard
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalProducts,
      totalCustomers,
      allOrders,
      lowStockProducts,
      recentOrders,
      products,
    ] = await Promise.all([
      Product.countDocuments(),
      User.countDocuments({ role: "customer" }),
      Order.find().sort({ createdAt: 1 }),
      Product.find({ stockMeters: { $lte: 25 } })
        .sort({ stockMeters: 1 })
        .limit(8)
        .select("name slug category pricePerMeter stockMeters images"),
      Order.find().sort({ createdAt: -1 }).limit(6),
      Product.find().select("category"),
    ]);

    const activeOrders = allOrders.filter(
      (o) => o.status !== "Cancelled" && o.status !== "Returned"
    );
    const totalRevenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalOrders = allOrders.length;

    // Monthly revenue & orders for Recharts
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyMap = {};
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`;
      monthlyMap[key] = { month: key, revenue: 0, orders: 0 };
    }

    activeOrders.forEach((order) => {
      const d = new Date(order.createdAt);
      const key = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`;
      if (monthlyMap[key]) {
        monthlyMap[key].revenue += order.totalAmount;
        monthlyMap[key].orders += 1;
      }
    });

    // Category breakdown for Recharts
    const categoryCountMap = {};
    products.forEach((p) => {
      categoryCountMap[p.category] = (categoryCountMap[p.category] || 0) + 1;
    });
    const categoryBreakdown = Object.entries(categoryCountMap).map(([name, count]) => ({
      name: name.replace(" Fabrics", ""),
      products: count,
    }));

    // Order status counts
    const statusMap = {};
    allOrders.forEach((o) => {
      statusMap[o.status] = (statusMap[o.status] || 0) + 1;
    });
    const orderStatusBreakdown = Object.entries(statusMap).map(([status, count]) => ({
      status,
      count,
    }));

    res.json({
      kpis: {
        totalRevenue,
        totalOrders,
        totalCustomers,
        totalProducts,
        pendingOrders: statusMap["Pending"] || 0,
        lowStockCount: lowStockProducts.length,
      },
      lowStockProducts,
      recentOrders,
      salesChart: Object.values(monthlyMap),
      categoryBreakdown,
      orderStatusBreakdown,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard stats", error: error.message });
  }
};

// GET /api/admin/customers
export const getCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 });

    const orderAgg = await Order.aggregate([
      {
        $group: {
          _id: "$customerEmail",
          orderCount: { $sum: 1 },
          totalSpent: { $sum: "$totalAmount" },
        },
      },
    ]);
    const statsMap = {};
    orderAgg.forEach((row) => {
      statsMap[row._id] = { orderCount: row.orderCount, totalSpent: row.totalSpent };
    });

    const enriched = customers.map((c) => ({
      ...c.toObject(),
      orderCount: statsMap[c.email]?.orderCount || 0,
      totalSpent: statsMap[c.email]?.totalSpent || 0,
    }));

    res.json(enriched);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch customers", error: error.message });
  }
};

// GET /api/admin/customers/:id/orders
export const getCustomerOrders = async (req, res) => {
  try {
    const customer = await User.findById(req.params.id).select("-password");
    if (!customer) return res.status(404).json({ message: "Customer not found" });

    const orders = await Order.find({
      $or: [{ user: customer._id }, { customerEmail: customer.email }],
    }).sort({ createdAt: -1 });

    res.json({ customer, orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch customer orders", error: error.message });
  }
};

// PATCH /api/admin/customers/:id/toggle
export const toggleCustomerStatus = async (req, res) => {
  try {
    const customer = await User.findById(req.params.id).select("-password");
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    customer.isActive = !customer.isActive;
    await customer.save();
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: "Failed to update customer status", error: error.message });
  }
};
