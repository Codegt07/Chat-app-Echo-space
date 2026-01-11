import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import getCurrentUser from "./customHooks/getCurrentUser.jsx";
import getOtherUsers from "./customHooks/getOtherUsers.jsx.";
import {io} from "socket.io-client"
import { serverUrl } from "./main";
import { setOnlineUsers, setSocket } from "./redux/userSlice";

function App() {
  getCurrentUser();
  getOtherUsers();

  const { userData, socket,onlineUsers } = useSelector(state => state.user);
  let dispatch=useDispatch()

  useEffect(()=>{
    if(userData){
    const socketio=io(`${serverUrl}`,{
      query:{
        userId:userData?._id
      }
    })

    dispatch(setSocket(socketio))

    socketio.on("getOnlineUsers",(users)=>{
      dispatch(setOnlineUsers(users))
    })

    return ()=>socketio.close()

    }else{
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }


  },[userData])


  return (
    <Routes>
      <Route
        path="/login"
        element={!userData ? <Login /> : <Navigate to="/" replace />}
      />
      <Route
        path="/signup"
        element={!userData ? <Signup /> : <Navigate to="/" replace />}
      />

      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/profile"
        element={userData ? <Profile /> : <Navigate to="/login" replace />}
      />
    </Routes>
  );
}

export default App;
