/**
 * ShopSphere Client-Side Storage Engine
 * Manages user authentication, sessions, orders, promo validation, and verified product reviews.
 */

import { FALLBACK_CATALOG } from '../data/fallbackCatalog.js';
import { PROMO_CODES } from '../features/cart/cartSlice.js';

const USERS_KEY = 'shopsphere_users';
const CURRENT_USER_KEY = 'shopsphere_current_user';
const ORDERS_KEY = 'shopsphere_orders';
const REVIEWS_KEY = 'shopsphere_reviews';

const INITIAL_DEMO_USERS = [
  {
    id: 'usr_anubhav',
    name: 'Anubhav User',
    email: 'anubhav@example.com',
    password: 'Password123!',
    role: 'customer',
    createdAt: new Date('2025-01-15T10:00:00.000Z').toISOString(),
  },
  {
    id: 'usr_priya',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'Password123!',
    role: 'customer',
    createdAt: new Date('2025-02-10T14:30:00.000Z').toISOString(),
  },
];

const INITIAL_REVIEWS = {
  1: [
    {
      id: 'rev_101',
      author: 'Vikramaditya Nair',
      city: 'Kochi',
      rating: 5,
      title: 'Built like an heirloom pack',
      comment: 'Heavyweight G-1000 canvas holds a 15-inch MacBook Pro comfortably even in monsoon rain.',
      verified: true,
      createdAt: '2026-10-12T09:15:00.000Z',
    },
    {
      id: 'rev_102',
      author: 'Meera Kulkarni',
      city: 'Pune',
      rating: 4,
      title: 'Clean profile for office & weekend trips',
      comment: 'Minimalist silhouette without bulky exterior straps. Delivery arrived in 48 hours.',
      verified: true,
      createdAt: '2026-10-18T14:40:00.000Z',
    },
  ],
};

const readStorage = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.error(`[storageService] Error reading key "${key}":`, err);
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`[storageService] Error writing key "${key}":`, err);
  }
};

const initializeStorage = () => {
  const users = readStorage(USERS_KEY, null);
  if (!users || !Array.isArray(users) || users.length === 0) {
    writeStorage(USERS_KEY, INITIAL_DEMO_USERS);
  }

  const orders = readStorage(ORDERS_KEY, null);
  if (!orders || !Array.isArray(orders) || orders.length === 0) {
    const seedOrder = {
      _id: 'ORD-DEMO-9481',
      id: 'ORD-DEMO-9481',
      user: 'usr_anubhav',
      items: [
        {
          productId: 1,
          title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
          price: 9345.75,
          quantity: 1,
          image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
          category: "men's clothing",
          itemTotal: 9345.75,
        },
      ],
      shippingAddress: {
        fullName: 'Anubhav User',
        street: 'Flat 402, Highline Residency',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560001',
        country: 'India',
        phone: '9876543210',
      },
      paymentMethod: 'UPI (Google Pay)',
      transactionRef: 'UTR2026101588412',
      couponCode: null,
      discount: 0,
      subtotal: 9345.75,
      shippingCost: 0,
      tax: 467.29,
      total: 9813.04,
      status: 'Confirmed',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    };
    writeStorage(ORDERS_KEY, [seedOrder]);
  }
};

initializeStorage();

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

export const storageService = {
  // ==================== AUTHENTICATION ====================
  login: async ({ email, password }) => {
    await new Promise((resolve) => setTimeout(resolve, 260));

    const users = readStorage(USERS_KEY, INITIAL_DEMO_USERS);
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user) {
      throw new Error('No account found with this email address. Please register.');
    }

    if (user.password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }

    const safeUser = sanitizeUser(user);
    writeStorage(CURRENT_USER_KEY, safeUser);
    return { user: safeUser };
  },

  register: async ({ name, email, password }) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const users = readStorage(USERS_KEY, INITIAL_DEMO_USERS);
    const normalizedEmail = email.trim().toLowerCase();
    const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (existing) {
      throw new Error('An account with this email address already exists. Please sign in.');
    }

    const newUser = {
      id: 'usr_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'customer',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeStorage(USERS_KEY, users);

    const safeUser = sanitizeUser(newUser);
    writeStorage(CURRENT_USER_KEY, safeUser);
    return { user: safeUser };
  },

  getCurrentUser: async () => {
    const user = readStorage(CURRENT_USER_KEY, null);
    if (!user) {
      throw new Error('No active user session');
    }
    return { user };
  },

  logout: async () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    return { message: 'Signed out successfully' };
  },

  // ==================== ORDERS & CHECKOUT ====================
  createOrder: async ({ items, shippingAddress, paymentMethod, couponCode = null, transactionRef = null }) => {
    await new Promise((resolve) => setTimeout(resolve, 320));

    if (!items || !Array.isArray(items) || items.length === 0) {
      throw new Error('Cannot create an order with an empty cart.');
    }

    const currentUser = readStorage(CURRENT_USER_KEY, null);
    const userId = currentUser ? currentUser.id : 'usr_guest';

    const enrichedItems = items.map((cartItem) => {
      const catalogItem = FALLBACK_CATALOG.find((p) => p.id === Number(cartItem.productId));
      const price = Number(cartItem.price) || (catalogItem ? catalogItem.price : 999);
      const title = cartItem.title || (catalogItem ? catalogItem.title : 'Premium Item');
      const image = cartItem.image || (catalogItem ? catalogItem.image : '');
      const category = cartItem.category || (catalogItem ? catalogItem.category : 'General');
      const quantity = Math.max(1, Number(cartItem.quantity) || 1);
      const itemTotal = Number((price * quantity).toFixed(2));

      return {
        productId: cartItem.productId,
        title,
        price,
        quantity,
        image,
        category,
        ...(cartItem.variant ? { variant: cartItem.variant } : {}),
        itemTotal,
      };
    });

    const subtotal = Number(
      enrichedItems.reduce((acc, curr) => acc + curr.itemTotal, 0).toFixed(2)
    );

    // Apply promo discount if valid
    let discount = 0;
    const normalizedCode = couponCode ? String(couponCode).trim().toUpperCase() : null;
    if (normalizedCode && PROMO_CODES[normalizedCode]) {
      const promo = PROMO_CODES[normalizedCode];
      if (subtotal >= promo.minOrder) {
        if (promo.type === 'percent') {
          const raw = (subtotal * promo.value) / 100;
          discount = Number(Math.min(raw, promo.maxDiscount || raw).toFixed(2));
        } else {
          discount = Number(Math.min(promo.value, subtotal).toFixed(2));
        }
      }
    }

    const shippingCost = subtotal >= 999 ? 0 : 99;
    const taxable = Math.max(0, subtotal - discount);
    const tax = Number((taxable * 0.05).toFixed(2));
    const total = Number(Math.max(0, taxable + shippingCost + tax).toFixed(2));

    const orderId =
      'ORD-' +
      Math.random().toString(36).substring(2, 7).toUpperCase() +
      '-' +
      Date.now().toString().slice(-4);

    const utrRef =
      transactionRef ||
      'UTR' + new Date().getFullYear() + Math.floor(10000000 + Math.random() * 89999999);

    const newOrder = {
      _id: orderId,
      id: orderId,
      user: userId,
      items: enrichedItems,
      shippingAddress: {
        fullName: shippingAddress.fullName || currentUser?.name || 'Customer',
        street: shippingAddress.street || '',
        city: shippingAddress.city || 'Mumbai',
        state: shippingAddress.state || 'Maharashtra',
        postalCode: shippingAddress.postalCode || '400001',
        country: shippingAddress.country || 'India',
        phone: shippingAddress.phone || '9999999999',
      },
      paymentMethod: paymentMethod || 'UPI (Google Pay)',
      transactionRef: utrRef,
      couponCode: discount > 0 ? normalizedCode : null,
      discount,
      subtotal,
      shippingCost,
      tax,
      total,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    const orders = readStorage(ORDERS_KEY, []);
    orders.unshift(newOrder);
    writeStorage(ORDERS_KEY, orders);

    return { order: newOrder };
  },

  getUserOrders: async () => {
    await new Promise((resolve) => setTimeout(resolve, 180));

    const currentUser = readStorage(CURRENT_USER_KEY, null);
    const allOrders = readStorage(ORDERS_KEY, []);

    if (!currentUser) {
      return { orders: allOrders };
    }

    const userOrders = allOrders.filter(
      (order) => order.user === currentUser.id || order.user === 'usr_guest' || order.user === 'usr_anubhav'
    );

    return { orders: userOrders };
  },

  getOrderById: async (orderId) => {
    await new Promise((resolve) => setTimeout(resolve, 180));

    const allOrders = readStorage(ORDERS_KEY, []);
    const order = allOrders.find((o) => o._id === orderId || o.id === orderId);

    if (!order) {
      throw new Error(`Order #${orderId} was not found.`);
    }

    return { order };
  },

  // ==================== VERIFIED PRODUCT REVIEWS ====================
  getProductReviews: (productId) => {
    const allReviews = readStorage(REVIEWS_KEY, INITIAL_REVIEWS);
    return allReviews[String(productId)] || [];
  },

  addProductReview: (productId, { author, city = 'India', rating, title, comment }) => {
    const allReviews = readStorage(REVIEWS_KEY, INITIAL_REVIEWS);
    const key = String(productId);
    const existing = allReviews[key] || [];

    const newReview = {
      id: 'rev_' + Date.now().toString(36),
      author: author.trim() || 'Verified Patron',
      city: city.trim() || 'India',
      rating: Math.max(1, Math.min(5, Number(rating) || 5)),
      title: title.trim() || 'Verified Purchase',
      comment: comment.trim(),
      verified: true,
      createdAt: new Date().toISOString(),
    };

    allReviews[key] = [newReview, ...existing];
    writeStorage(REVIEWS_KEY, allReviews);
    return allReviews[key];
  },
};
