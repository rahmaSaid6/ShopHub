import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    items: [],
  };

// The server calculates the final total, checks the stock and updates MongoDB
export const checkout = createAsyncThunk("cart/checkout", async (items) => {
    try {
      const response = await axios.post("http://localhost:3001/checkout", {
        items: items.map((item) => ({ productId: item._id, quantity: item.quantity })),
      });
      return response.data;
    } catch (error) {
      const err = error.response?.data?.error || "Checkout failed";
      alert(err);
      throw new Error(err);
    }
  });

const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
      addToCart: (state, action) => {
        const product = action.payload;
        const found = state.items.find((item) => item._id === product._id);
        if (found) {
          if (found.quantity < found.stock) {
            found.quantity = found.quantity + 1;
          }
        } else {
          // "stock" = how many exist in MongoDB, "quantity" = how many the user wants
          state.items.push({ ...product, stock: product.quantity, quantity: 1, selected: true });
        }
      },
      removeFromCart: (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
      },
      toggleSelected: (state, action) => {
        const item = state.items.find((i) => i._id === action.payload);
        if (item) item.selected = !item.selected;
      },
      setQuantity: (state, action) => {
        const item = state.items.find((i) => i._id === action.payload.id);
        if (item && action.payload.quantity >= 1 && action.payload.quantity <= item.stock) {
          item.quantity = action.payload.quantity;
        }
      },
      clearCart: (state) => {
        state.items = [];
      },
    },
    extraReducers: (builder) => {
      builder.addCase(checkout.fulfilled, (state) => {
        // the purchased (selected) items leave the cart
        state.items = state.items.filter((item) => !item.selected);
      });
    },
  });

export const { addToCart, removeFromCart, toggleSelected, setQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
