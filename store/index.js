import { configureStore } from "@reduxjs/toolkit";
import researchReducer from "@/store/researchSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      research: researchReducer,
    },
  });
