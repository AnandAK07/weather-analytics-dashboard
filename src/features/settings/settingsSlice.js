import { createSlice } from "@reduxjs/toolkit";
import { loadUnit, saveUnit } from "../../utils/localStorage";

const settingsSlice = createSlice({
  name: "settings",
  initialState: {
    unit: loadUnit(),
  },
  reducers: {
    toggleUnit: (state) => {
      state.unit = state.unit === "celsius" ? "fahrenheit" : "celsius";
      saveUnit(state.unit);
    },
  },
});

export const { toggleUnit } = settingsSlice.actions;
export default settingsSlice.reducer;
