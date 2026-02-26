import { createSlice } from "@reduxjs/toolkit";
import { loadFavorites, saveFavorites } from "../../utils/localStorage";

// const loadFavorites = () => {
//   try {
//     return JSON.parse(localStorage.getItem("favorites")) || [];
//   } catch {
//     return [];
//   }
// };

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: loadFavorites(),
  reducers: {
    addFavorite: (state, action) => {
      if (!state.includes(action.payload)) {
        state.push(action.payload);
        localStorage.setItem("favorites", JSON.stringify(state));
      }
    },
    removeFavorite: (state, action) => {
      const newState = state.filter((city) => city !== action.payload);
      saveFavorites(newState);
      return newState;
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
