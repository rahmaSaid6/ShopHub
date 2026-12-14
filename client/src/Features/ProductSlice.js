import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
    products: [],
    search: "",
  };

// CREATE
// productData is a FormData (text fields + the picture). The email tells the server who is asking (admin only).
export const addProduct = createAsyncThunk("products/addProduct", async (productData, { getState }) => {
    try {
      const response = await axios.post("http://localhost:3001/addProduct", productData, {
        headers: { "x-user-email": getState().users.user.email },
      });
      return response.data.product;
    } catch (error) {
      const err = error.response?.data?.error || "Could not add the product";
      alert(err);
      throw new Error(err);
    }
  });

// READ
export const getProducts = createAsyncThunk("products/getProducts", async () => {
  try {
    const response = await axios.get("http://localhost:3001/getProducts");
    return response.data.products;
  }
  catch (error) {
    console.log(error);
  }
});

// UPDATE
export const updateProduct = createAsyncThunk("products/updateProduct", async ({ id, formData }, { getState }) => {
    try {
      const response = await axios.put(
        `http://localhost:3001/updateProduct/${id}`,
        formData,
        { headers: { "x-user-email": getState().users.user.email } }
      );
      return response.data.product;
    } catch (error) {
      const err = error.response?.data?.error || "Could not update the product";
      alert(err);
      throw new Error(err);
    }
  });

// DELETE
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (productId, { getState }) => {
    try {
      const response = await axios.delete(
        `http://localhost:3001/deleteProduct/${productId}`,
        { headers: { "x-user-email": getState().users.user.email } }
      );
      return response.data.product;
    }
    catch (error) {
      const err = error.response?.data?.error || "Could not delete the product";
      alert(err);
      throw new Error(err);
    }
  }
);

const productSlice = createSlice({
    name: "products",
    initialState: initialState,
    reducers: {
      // text typed in the search box of the navigation bar
      setSearch: (state, action) => {
        state.search = action.payload;
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(addProduct.fulfilled, (state, action) => {
          state.products.unshift(action.payload);
        })
        .addCase(getProducts.fulfilled, (state, action) => {
          state.products = action.payload;
        })
        .addCase(updateProduct.fulfilled, (state, action) => {
          state.products = state.products.map((p) =>
            p._id === action.payload._id ? action.payload : p
          );
        })
        .addCase(deleteProduct.fulfilled, (state, action) => {
          state.products = state.products.filter(
            (product) => product._id !== action.payload._id
          );
        });
    },
  });

export const { setSearch } = productSlice.actions;
export default productSlice.reducer;
