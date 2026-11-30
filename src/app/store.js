import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../entities/cart/model/cartSlice";
import productReducer from "../entities/product/model/productSlice";
import userReducer from "../entities/user/model/userSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    user: userReducer,
  },
});
