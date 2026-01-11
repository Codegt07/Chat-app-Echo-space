import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";  
import { setOtherUsers, setUserData } from "../redux/userSlice";
import { serverUrl } from "../main";

const usegetOtherUsers = () => {
  const dispatch = useDispatch()
  let {userData}=useSelector(state=>state.user)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/others`, {
          withCredentials: true, 
        });
        dispatch(setOtherUsers(result.data)); 
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();
  }, [userData]); 
};

export default usegetOtherUsers


