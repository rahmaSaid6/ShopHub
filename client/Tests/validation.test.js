import { describe, it, expect } from "vitest";
import { productSchemaValidation } from "../src/Validations/ProductValidations";
import { userSchemaValidation } from "../src/Validations/UserValidations";

const validProduct = {
  name: "Lamp", description: "", price: 5, discount: 0, quantity: 2,
  category: "Home", condition: "New", featured: false, releaseDate: "2026-02-01",
};

describe("Validations", () => {
  it("should accept a valid product", async () => {
    expect(await productSchemaValidation.isValid(validProduct)).toBe(true);
  });

  it("should reject a negative price", async () => {
    expect(await productSchemaValidation.isValid({ ...validProduct, price: -1 })).toBe(false);
  });

  it("should reject a discount over 100", async () => {
    expect(await productSchemaValidation.isValid({ ...validProduct, discount: 101 })).toBe(false);
  });

  it("should reject different passwords when registering", async () => {
    const user = { name: "Sam", email: "sam@x.com", password: "abcd", confirmPassword: "zzzz" };
    expect(await userSchemaValidation.isValid(user)).toBe(false);
  });
});
