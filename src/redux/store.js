import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import corporatorHomeReducer from "./slices/corporatorHomeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    corporatorHome: corporatorHomeReducer,
  },
});
