import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cartSlice";
import watchlistReducer from "../features/watchlistSlice";

export const store = configureStore({

  reducer: {

    cart: cartReducer,

    watchlist: watchlistReducer

  }

});