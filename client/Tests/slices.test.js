import { describe, it, expect } from "vitest";
import productReducer, { setSearch, getProducts, deleteProduct } from "../src/Features/ProductSlice";
import cartReducer, { addToCart, toggleSelected, removeFromCart } from "../src/Features/CartSlice";

const product = { _id: "1", name: "A", quantity: 2, finalPrice: 10 };

describe("Redux slices", () => {
  it("should save the search text", () => {
    const state = productReducer(undefined, setSearch("watch"));
    expect(state.search).toBe("watch");
  });

  it("should store the products and remove a deleted one", () => {
    const list = [{ _id: "1" }, { _id: "2" }];
    let state = productReducer(undefined, { type: getProducts.fulfilled.type, payload: list });
    expect(state.products.length).toBe(2);
    state = productReducer(state, { type: deleteProduct.fulfilled.type, payload: { _id: "1" } });
    expect(state.products.map((p) => p._id)).toEqual(["2"]);
  });

  it("should add to the cart but never above the stock", () => {
    let state = cartReducer(undefined, addToCart(product));
    state = cartReducer(state, addToCart(product));
    state = cartReducer(state, addToCart(product)); // stock is only 2
    expect(state.items[0].quantity).toBe(2);
  });

  it("should untick and remove cart items", () => {
    let state = cartReducer(undefined, addToCart(product));
    state = cartReducer(state, toggleSelected("1"));
    expect(state.items[0].selected).toBe(false);
    state = cartReducer(state, removeFromCart("1"));
    expect(state.items.length).toBe(0);
  });
});
