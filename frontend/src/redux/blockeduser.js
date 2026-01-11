import { createSlice } from "@reduxjs/toolkit";

const blockedUsersSlice = createSlice({
  name: "blockedUsers",
  initialState: [],
  reducers: {
    setBlockedUsers: (state, action) => action.payload,
    addBlockedUser: (state, action) => {
      state.push(action.payload);
    },
    removeBlockedUser: (state, action) =>
      state.filter(id => id !== action.payload),
  },
});

export const {
  setBlockedUsers,
  addBlockedUser,
  removeBlockedUser,
} = blockedUsersSlice.actions;

export default blockedUsersSlice.reducer;
