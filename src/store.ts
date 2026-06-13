import { configureStore } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

type AuthState = {
  isAuth: boolean;
};

const initialState: AuthState = {
  isAuth: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state) {
      state.isAuth = true;
    },
    logout(state) {
      state.isAuth = false;
    },
  },
});

export const store = configureStore({
  reducer: authSlice.reducer,
});

export type RootState = ReturnType<typeof store.getState>;
export const selectIsAuth = (state: RootState) => state.isAuth;

export const { login, logout } = authSlice.actions;
