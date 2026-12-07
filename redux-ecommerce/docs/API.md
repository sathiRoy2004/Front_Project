# ShopSphere Client Service API Documentation

Comprehensive reference for the **ShopSphere** client-side storage services and catalogue interfaces.

---

## 1. Authentication Services (`storageService.js`)

### Register User

- **Method:** `storageService.register({ name, email, password })`
- **Access:** Public
- **Storage Target:** `localStorage['shopsphere_users']`, `localStorage['shopsphere_current_user']`

**Parameters:**

```javascript
{
  name: "Jane Doe",
  email: "jane@example.com",
  password: "SecurePassword123!"
}
```

**Returns:**

```javascript
{
  user: {
    id: "usr_abc123",
    name: "Jane Doe",
    email: "jane@example.com",
    role: "customer",
    createdAt: "2026-11-05T15:30:00.000Z"
  }
}
```

---

### Login User

- **Method:** `storageService.login({ email, password })`
- **Access:** Public

**Parameters:**

```javascript
{
  email: "anubhav@example.com",
  password: "Password123!"
}
```

**Returns:**

```javascript
{
  user: {
    id: "usr_anubhav",
    name: "Anubhav User",
    email: "anubhav@example.com",
    role: "customer"
  }
}
```

---

### Get Active Session

- **Method:** `storageService.getCurrentUser()`
- **Access:** Public
- **Returns:** `{ user: currentUserObject }` or throws error if unauthenticated.

---

### Logout User

- **Method:** `storageService.logout()`
- **Access:** Authenticated
- **Returns:** `{ message: "Signed out successfully" }`

---

## 2. Order Services (`storageService.js`)

### Create Order

- **Method:** `storageService.createOrder({ items, shippingAddress, paymentMethod })`
- **Access:** Public / Authenticated
- **Calculation Rules:**
  - Free delivery for subtotal $\ge ₹999$, else flat $₹99$.
  - GST: 5% of subtotal.
  - Unique Order ID: `ORD-XXXXX-XXXX`.
- **Storage Target:** `localStorage['shopsphere_orders']`

**Parameters:**

```javascript
{
  items: [
    {
      productId: 1,
      title: "Fjallraven Backpack",
      price: 9345.75,
      quantity: 1,
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
      category: "men's clothing"
    }
  ],
  shippingAddress: {
    fullName: "Anubhav User",
    street: "402 Cyber City",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560001",
    country: "India",
    phone: "9876543210"
  },
  paymentMethod: "UPI (Google Pay)"
}
```

**Returns:**

```javascript
{
  order: {
    _id: "ORD-94B8A-1823",
    id: "ORD-94B8A-1823",
    user: "usr_anubhav",
    items: [...],
    subtotal: 9345.75,
    shippingCost: 0,
    tax: 467.29,
    total: 9813.04,
    status: "Confirmed",
    createdAt: "2026-11-05T15:35:00.000Z"
  }
}
```

---

### Get User Orders

- **Method:** `storageService.getUserOrders()`
- **Returns:** `{ orders: [...] }`

---

### Get Order by ID

- **Method:** `storageService.getOrderById(orderId)`
- **Returns:** `{ order: {...} }`

---

## 3. Product Catalogue Services (`productApi.js`)

- **`fetchAllProducts()`**: Retrieves catalogue from FakeStore API directly with automatic client fallback to `FALLBACK_CATALOG` in INR (₹).
- **`fetchProductById(id)`**: Fetches item from FakeStore API or fallback catalogue.
- **`fetchCategories()`**: Returns `['electronics', 'jewelery', "men's clothing", "women's clothing"]`.
