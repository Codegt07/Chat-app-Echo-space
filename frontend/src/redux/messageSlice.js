import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
  name: "message",
  initialState: {
    messages: [],
  },
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    deleteConversationForMe: (state) => {
      state.messages = [];
    },
  },
});

export const { setMessages, addMessage, deleteConversationForMe } = messageSlice.actions;
export default messageSlice.reducer;
