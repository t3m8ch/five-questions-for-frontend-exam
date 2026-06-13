import { createAsyncThunk } from "@reduxjs/toolkit";

export type Post = {
  id: number;
  text: string;
};

export function fetchPosts(startFrom: number): Promise<Post[]> {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (Math.random() > 0.5) {
        reject("Server error");
      } else {
        resolve([
          {
            id: startFrom,
            text: "aboba",
          },
          {
            id: startFrom + 1,
            text: "cringe",
          },
        ]);
      }
    }, 2000),
  );
}

export const fetchPostsThunk = createAsyncThunk<
  Post[],
  { startFrom: number },
  { rejectValue: string }
>("posts/fetch", async (data, thunk) => {
  try {
    return await fetchPosts(data.startFrom);
  } catch {
    return thunk.rejectWithValue("ERROR");
  }
});
