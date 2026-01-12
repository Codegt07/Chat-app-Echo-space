import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";  
import { setOtherUsers } from "../redux/userSlice";
import { serverUrl } from "../main";

const useGetOtherUsers = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    if (!userData) return;
    const fetchUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/others`, {
          withCredentials: true, 
        });
        dispatch(setOtherUsers(result.data)); 
      } catch (error) {
        console.log("Error fetching users:", error);
      }
    };

    fetchUser();
  }, [userData, dispatch]); 
};

export default useGetOtherUsers;



