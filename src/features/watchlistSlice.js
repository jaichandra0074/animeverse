import { createSlice } from "@reduxjs/toolkit";

const watchlistSlice = createSlice({
  name: "watchlist",

  initialState: {
    anime: []
  },

  reducers: {

    addToWatchlist: (state, action) => {

      const exists = state.anime.find(
        item => item.id === action.payload.id
      );

      if (!exists) {
        state.anime.push(action.payload);
      }

    },

    removeFromWatchlist: (state, action) => {

      state.anime = state.anime.filter(
        item => item.id !== action.payload
      );

    }

  }
});

export const {
  addToWatchlist,
  removeFromWatchlist
} = watchlistSlice.actions;

export default watchlistSlice.reducer;