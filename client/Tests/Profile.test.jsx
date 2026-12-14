import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import React from "react";
import usersReducer from "../src/Features/UserSlice";
import Profile from "../src/Components/Profile";

const setup = (user) => {
  const store = configureStore({
    reducer: { users: usersReducer },
    preloadedState: { users: { user: user, isLoading: false, isSuccess: true, isError: false } },
  });
  render(
    <Provider store={store}>
      <Profile />
    </Provider>
  );
};

describe("Profile page", () => {
  it("should show the user email and a name box with the saved name", () => {
    setup({ name: "sara", email: "sara@x.com", role: "customer" });
    expect(screen.getByText(/rahma@x\.com/)).toBeDefined();
    expect(screen.getByLabelText("Name").value).toBe("Rahma");
  });

  it("should show the saved profile picture from the server", () => {
    setup({ name: "aya", email: "aya@x.com", profilePic: "me.png" });
    expect(screen.getByAltText("Profile").getAttribute("src")).toBe("http://localhost:3001/uploads/me.png");
  });

  it("should show the Admin badge only for the admin", () => {
    setup({ name: "Boss", email: "admin@shophub.com", role: "admin" });
    expect(screen.getByText("Admin")).toBeDefined();
  });
});
