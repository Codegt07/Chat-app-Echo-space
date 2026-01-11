import { createSlice } from "@reduxjs/toolkit";

const userSlice=createSlice({
  name:"user",
  initialState:{
    userData:null,
    otherUsers:null,
    selectedUser:null,
    socket:null,
    onlineUsers:null,
    searchData:null,
    themeColor: localStorage.getItem("themeColor") || "#6366f1",
    blockedUsers: [], // users you blocked
    blockedBy: [], //


  },
  reducers:{
    setUserData:(state,action)=>{
        state.userData=action.payload
    },
    setOtherUsers:(state,action)=>{
      state.otherUsers=action.payload

    },
    setSelectedUser:(state,action)=>{
      state.selectedUser=action.payload
  },
  setSocket:(state,action)=>{
      state.socket=action.payload
  },
  setOnlineUsers:(state,action)=>{
      state.onlineUsers=action.payload
  },
   setSearchData:(state,action)=>{
      state.searchData=action.payload
  },
   setThemeColor: (state, action) => {
    state.themeColor = action.payload;
  },
  addBlockedUser: (state, action) => {
      if (!state.blockedUsers.includes(action.payload)) {
        state.blockedUsers.push(action.payload);
      }
    },
    removeBlockedUser: (state, action) => {
      state.blockedUsers = state.blockedUsers.filter(
        (id) => id !== action.payload
      );
    },
    setBlockedBy: (state, action) => {
      // action.payload is an array of user IDs who blocked the current user
      state.blockedBy = action.payload;
    }
  }
  })

  export const {setUserData,setOtherUsers,setSelectedUser,setSocket,setOnlineUsers,setSearchData,setThemeColor,addBlockedUser,removeBlockedUser,setBlockedBy} = userSlice.actions
  export default userSlice.reducer