import { configureStore } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { fetchPostsThunk, type Post } from "./api";
import { useDispatch, useSelector } from "react-redux";

type AuthState = {
  isAuth: boolean;
};

const authInitialState: AuthState = {
  isAuth: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState: authInitialState,
  reducers: {
    login(state) {
      state.isAuth = true;
    },
    logout(state) {
      state.isAuth = false;
    },
  },
});

type PostsState =
  | {
      status: "pending";
    }
  | {
      status: "fulfilled";
      posts: Post[];
    }
  | {
      status: "rejected";
      error: string;
    };

const postsInitialState = {
  status: "pending",
} as PostsState;

const postsSlice = createSlice({
  name: "posts",
  initialState: postsInitialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchPostsThunk.pending, () => ({
        status: "pending",
      }))
      .addCase(fetchPostsThunk.fulfilled, (_, action) => ({
        status: "fulfilled",
        posts: action.payload,
      }))
      .addCase(fetchPostsThunk.rejected, (_, action) => ({
        status: "rejected",
        error: action.payload,
      }));
  },
});

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    posts: postsSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export const { login, logout } = authSlice.actions;
