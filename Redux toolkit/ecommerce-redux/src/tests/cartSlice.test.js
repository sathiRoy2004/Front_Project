
import { describe, it, expect } from "vitest";

import cartReducer, {
  addToCart,
  updateQuantity,
  removeFromCart,
  selectSubtotal,
  selectDiscount,
  selectTax,
  selectFinalTotal,
} from "../features/cart/cartSlice";

const product = {
  id: 1,
  title: "Test Product",
  price: 1000,
  image: "test.jpg",
};

describe("Cart Reducer Tests", () => {
  it("should add product to cart", () => {
    const state = cartReducer(
      undefined,
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("should increase product quantity", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      addToCart(product)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("should update quantity", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      updateQuantity({
        id: 1,
        quantity: 5,
      })
    );

    expect(state.items[0].quantity).toBe(5);
  });

  it("should remove product", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });

  it("should calculate final price correctly", () => {
    const state = {
      cart: {
        items: [
          {
            ...product,
            quantity: 4,
          },
        ],
      },
    };

    expect(selectSubtotal(state)).toBe(4000);
    expect(selectDiscount(state)).toBe(200);
    expect(selectTax(state)).toBe(684);
    expect(selectFinalTotal(state)).toBe(4484);
  });
});
