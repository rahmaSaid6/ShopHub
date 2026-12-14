import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import React from "react";
import ProductCard from "../src/Components/ProductCard";

const product = {
  _id: "p1",
  name: "Smart Watch",
  description: "Tracks fitness",
  category: "Electronics",
  condition: "New",
  price: 100,
  discount: 10,
  finalPrice: 90,
  quantity: 5,
  inStock: true,
};

const setup = (p = product, onAdd = vi.fn(), isAdmin = true) => {
  render(
    <MemoryRouter>
      <ProductCard product={p} onAddToCart={onAdd} isAdmin={isAdmin} />
    </MemoryRouter>
  );
  return onAdd;
};

describe("ProductCard", () => {
  it("should show the name, description and final price", () => {
    setup();
    expect(screen.getByText("Smart Watch")).toBeDefined();
    expect(screen.getByText("Tracks fitness")).toBeDefined();
    expect(screen.getByText("90.000 OMR")).toBeDefined();
  });

  it("should call onAddToCart when the button is clicked", () => {
    const onAdd = setup();
    fireEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(onAdd).toHaveBeenCalledWith(product);
  });

  it("should disable the button when the product is out of stock", () => {
    setup({ ...product, inStock: false, quantity: 0 });
    expect(screen.getByRole("button", { name: /add to cart/i }).disabled).toBe(true);
  });

  it("should have an edit link for the admin", () => {
    setup();
    expect(screen.getByRole("link", { name: "Edit" }).getAttribute("href")).toBe("/edit-product/p1");
  });

  it("should hide the edit link from normal users", () => {
    setup(product, vi.fn(), false);
    expect(screen.queryByRole("link", { name: "Edit" })).toBeNull();
  });

  it("should show the product picture when it has one", () => {
    setup({ ...product, image: "lamp.png" });
    expect(screen.getByRole("img").getAttribute("src")).toBe("http://localhost:3001/uploads/lamp.png");
  });
});
