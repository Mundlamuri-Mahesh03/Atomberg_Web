import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  apiKey: localStorage.getItem("apiKey"),
  accessToken: localStorage.getItem("accessToken"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.apiKey = action.payload.apiKey;
      state.accessToken = action.payload.accessToken;

      localStorage.setItem("apiKey", action.payload.apiKey);
      localStorage.setItem("accessToken", action.payload.accessToken);
    },
    logout: (state) => {
      state.apiKey = null;
      state.accessToken = null;

      localStorage.removeItem("apiKey");
      localStorage.removeItem("accessToken");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
