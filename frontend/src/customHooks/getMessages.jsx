import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../main";
import { setMessages } from "../redux/messageSlice";

const getMessages= () => {
  const dispatch = useDispatch()
  let {userData,selectedUser}=useSelector(state=>state.user)

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/message/get/${selectedUser._id}`, {
          withCredentials: true,
        })
        dispatch(setMessages(result.data))
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchMessages();
  }, [selectedUser,userData]); 
};

export default getMessages


