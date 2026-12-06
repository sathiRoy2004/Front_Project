
import { describe, it, expect } from "vitest";

import productReducer, {
  fetchProducts,
  selectAllProducts,
} from "../features/products/productSlice";

describe("Product Reducer Tests", () => {
  it("should handle loading state", () => {
    const state = productReducer(
      undefined,
      fetchProducts.pending("request-1")
    );

    expect(state.status).toBe("loading");
  });

  it("should handle successful API response", () => {
    const products = [
      {
        id: 1,
        title: "Laptop",
        price: 500,
        category: "electronics",
      },
    ];

    const state = productReducer(
      undefined,
      fetchProducts.fulfilled(products, "request-1")
    );

    expect(state.status).toBe("succeeded");
    expect(state.ids).toContain(1);
  });

  it("should handle API failure", () => {
    const state = productReducer(
      undefined,
      fetchProducts.rejected(
        new Error("API failed"),
        "request-1",
        undefined,
        "Network Error"
      )
    );

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Network Error");
  });

  it("should select all products", () => {
    const products = [
      {
        id: 1,
        title: "Laptop",
        price: 500,
      },
    ];

    const state = {
      products: productReducer(
        undefined,
        fetchProducts.fulfilled(products, "request-2")
      ),
    };

    expect(selectAllProducts(state)).toHaveLength(1);
  });
});
