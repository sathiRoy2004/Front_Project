import { describe, it, expect, beforeEach } from 'vitest';
import { storageService } from '../services/storageService.js';

describe('ShopSphere Storage Engine (Client-Side LocalStorage Services)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Authentication Service', () => {
    it('should successfully log in with pre-seeded demo credentials', async () => {
      const result = await storageService.login({
        email: 'anubhav@example.com',
        password: 'Password123!',
      });

      expect(result).toBeDefined();
      expect(result.user).toBeDefined();
      expect(result.user.email).toBe('anubhav@example.com');
      expect(result.user.name).toBe('Anubhav User');
      expect(result.user).not.toHaveProperty('password');

      // Verify active session was stored in localStorage
      const session = await storageService.getCurrentUser();
      expect(session.user.email).toBe('anubhav@example.com');
    });

    it('should reject login with wrong password', async () => {
      await expect(
        storageService.login({
          email: 'anubhav@example.com',
          password: 'IncorrectPassword',
        })
      ).rejects.toThrow('Incorrect password');
    });

    it('should reject login for non-existent email', async () => {
      await expect(
        storageService.login({
          email: 'nonexistent@example.com',
          password: 'Password123!',
        })
      ).rejects.toThrow('No account found');
    });

    it('should register a new user and store credentials safely', async () => {
      const regResult = await storageService.register({
        name: 'Karan Sharma',
        email: 'karan@example.com',
        password: 'SecurePassword!99',
      });

      expect(regResult.user.name).toBe('Karan Sharma');
      expect(regResult.user.email).toBe('karan@example.com');
      expect(regResult.user).not.toHaveProperty('password');

      // Verify immediate login with newly registered credentials
      const loginResult = await storageService.login({
        email: 'karan@example.com',
        password: 'SecurePassword!99',
      });
      expect(loginResult.user.email).toBe('karan@example.com');
    });

    it('should prevent registering duplicate email addresses', async () => {
      await storageService.register({
        name: 'Original User',
        email: 'duplicate@example.com',
        password: 'Password123!',
      });

      await expect(
        storageService.register({
          name: 'Duplicate Attempt',
          email: 'duplicate@example.com',
          password: 'AnotherPassword456',
        })
      ).rejects.toThrow('already exists');
    });

    it('should clear active session upon logout', async () => {
      await storageService.login({
        email: 'anubhav@example.com',
        password: 'Password123!',
      });

      const logoutResult = await storageService.logout();
      expect(logoutResult.message).toBe('Signed out successfully');

      await expect(storageService.getCurrentUser()).rejects.toThrow('No active user session');
    });
  });

  describe('Orders Service & Authoritative Calculations', () => {
    it('should create an order with authoritative Indian currency calculations and free shipping for subtotal >= ₹999', async () => {
      // Login first so order is associated with user
      await storageService.login({
        email: 'anubhav@example.com',
        password: 'Password123!',
      });

      const orderPayload = {
        items: [
          {
            productId: 1,
            title: 'Fjallraven Backpack',
            price: 9345.75,
            quantity: 1,
            image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
            category: "men's clothing",
          },
        ],
        shippingAddress: {
          fullName: 'Anubhav User',
          street: '402 Cyber City',
          city: 'Bengaluru',
          state: 'Karnataka',
          postalCode: '560001',
          country: 'India',
          phone: '9876543210',
        },
        paymentMethod: 'UPI (PhonePe)',
      };

      const result = await storageService.createOrder(orderPayload);
      expect(result.order).toBeDefined();

      const order = result.order;
      expect(order._id).toMatch(/^ORD-/);
      expect(order.subtotal).toBe(9345.75);
      expect(order.shippingCost).toBe(0); // Free delivery >= 999
      expect(order.tax).toBe(467.29); // 5% GST
      expect(order.total).toBe(9813.04);
      expect(order.status).toBe('Confirmed');
      expect(order.paymentMethod).toBe('UPI (PhonePe)');

      // Verify order is retrievable via getUserOrders
      const userOrders = await storageService.getUserOrders();
      expect(userOrders.orders.some((o) => o._id === order._id)).toBe(true);
    });

    it('should charge flat ₹99 shipping for orders below ₹999 threshold', async () => {
      const orderPayload = {
        items: [
          {
            productId: 7,
            title: 'Princess Ring',
            price: 849.15, // Below 999
            quantity: 1,
            image: '',
            category: 'jewelery',
          },
        ],
        shippingAddress: {
          fullName: 'Priya',
          street: 'MG Road',
          city: 'Mumbai',
          state: 'Maharashtra',
          postalCode: '400001',
          country: 'India',
          phone: '9988776655',
        },
        paymentMethod: 'RuPay Card',
      };

      const result = await storageService.createOrder(orderPayload);
      const order = result.order;

      expect(order.subtotal).toBe(849.15);
      expect(order.shippingCost).toBe(99); // Flat ₹99 below 999
      expect(order.tax).toBe(42.46); // 5% GST on 849.15 = 42.4575 -> 42.46
      expect(order.total).toBe(990.61); // 849.15 + 99 + 42.46 = 990.61
    });

    it('should find an order by its ID', async () => {
      const result = await storageService.createOrder({
        items: [{ productId: 2, price: 1895.5, quantity: 1, title: 'Slim Fit Tee' }],
        shippingAddress: { fullName: 'Test Buyer' },
        paymentMethod: 'Net Banking (HDFC)',
      });

      const found = await storageService.getOrderById(result.order._id);
      expect(found.order._id).toBe(result.order._id);
      expect(found.order.total).toBe(result.order.total);
    });

    it('should apply promo discount and attach UTR reference when creating an order', async () => {
      const result = await storageService.createOrder({
        items: [{ productId: 1, price: 2000, quantity: 1, title: 'Archive Piece' }],
        shippingAddress: { fullName: 'Promo Buyer' },
        paymentMethod: 'UPI (GPay)',
        couponCode: 'ATELIER15',
      });

      expect(result.order.couponCode).toBe('ATELIER15');
      expect(result.order.discount).toBe(300);
      expect(result.order.tax).toBe(85);
      expect(result.order.total).toBe(1785);
      expect(result.order.transactionRef).toMatch(/^UTR/);
    });
  });

  describe('Verified Product Reviews Service', () => {
    it('should store and retrieve reviews per product ID in localStorage', () => {
      const updated = storageService.addProductReview(42, {
        author: 'Neha Kapoor',
        city: 'Jaipur',
        rating: 5,
        title: 'Authentic finish',
        comment: 'Exceeded expectations in quality and packaging.',
      });

      expect(updated.length).toBeGreaterThanOrEqual(1);
      expect(updated[0].author).toBe('Neha Kapoor');

      const fetched = storageService.getProductReviews(42);
      expect(fetched[0].title).toBe('Authentic finish');
    });
  });
});

