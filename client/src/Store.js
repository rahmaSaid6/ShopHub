import {configureStore} from "@reduxjs/toolkit";
import usersReducer from "./Features/UserSlice"; 
import productReducer from "./Features/ProductSlice";
import cartReducer from "./Features/CartSlice";
export const store = configureStore(
    {
        reducer:{
            users: usersReducer, 
            products: productReducer,
            cart: cartReducer,
        }
    }
);
