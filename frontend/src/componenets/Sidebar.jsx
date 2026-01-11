import React, { useEffect, useState } from "react";
import dp from "../assets/dp.png";
import { IoIosSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { BiLogOutCircle } from "react-icons/bi";
import { serverUrl } from "../main";
import axios from "axios";
import { setOtherUsers, setSearchData, setSelectedUser, setUserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  let [search, setSearch] = useState(false);
  let [input,setInput] = useState("")
  let { userData, otherUsers, selectedUser, onlineUsers, searchData, themeColor } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      let result = await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      dispatch(setOtherUsers(null));
      navigate("/login");
    } catch (error) {
      console.log(`Logout error ${error}`);
    }
  }

  const handleSearch = async () => {
    try {
      let result = await axios.get(`${serverUrl}/api/user/search?query=${input}`, { withCredentials: true });
      dispatch(setSearchData(result.data))
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if(input){
      handleSearch()
    }
  }, [input])

  return (
    <div className={`lg:w-[30%] overflow-hidden ${!selectedUser?"block":"hidden"} w-full h-full lg:block bg-slate-200 relative`}>

      {/* Logout Button */}
      <div
        className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center text-white shadow-gray-500 shadow-lg absolute bottom-[20px] left-[10px]"
        style={{ backgroundColor: themeColor }}
        onClick={handleLogout}
      >
        <BiLogOutCircle className="w-[25px] h-[25px]" />
      </div>

      {/* Search Results */}
      {input.length > 0 &&
        <div className="flex absolute items-center pt-[20px] top-[250px] bg-[white] w-full  h-[500px] overflow-y-auto flex-col gap-[10px] z-[150]">
          {searchData?.map((user) => (
            <div
              className="w-[95%] h-[60px] flex justify-start items-center gap-[20px] bg-white cursor-pointer hover:bg-[#b2ccdf]"
              onClick={() => {dispatch(setSelectedUser(user)); setInput(""); setSearch(false)}}
            >
              <div className="relative rounded-full flex justify-center items-center">
                <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg">
                  <img src={user.image || dp} alt="" className="h-[100%]" />
                </div>
                {onlineUsers?.includes(user._id) &&
                  <span className="w-[12px] h-[12px] rounded-full absolute bg-[#3aff20] bottom-[6px] right-[-1px] shadow-gray-500 shadow-md"></span>}
              </div>
              <h1 className="text-gray-800 font-semibold text-[20px]">{user.name || user.userName}</h1>
            </div>
          ))}
        </div>
      }

      {/* Header */}
      <div
        className="w-full h-[300px] rounded-b-[30%] shadow-lg flex flex-col justify-center shadow-gray-400 px-[20px]"
        style={{ backgroundColor: themeColor }}
      >
        <h1 className="text-white font-bold text-[25px]">Echo Space</h1>
        <div className="w-full flex justify-between items-center">
          <h1 className="text-gray-800 font-bold text-[25px]">
            Hi, {userData?.name || "user"}
          </h1>
          <div
            className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer"
            onClick={() => navigate("/profile")}
          >
            <img src={userData?.image || dp} alt="" className="h-[100%]" />
          </div>
        </div>

        <div className="w-full flex items-center gap-[20px] overflow-y-auto py-[15px]">
          {!search && (
            <div
              className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg"
              onClick={() => setSearch(true)}
            >
              <IoIosSearch className="w-[25px] h-[25px] text-white font-bold" />
            </div>
          )}

          {search && (
            <form className="w-full h-[60px] bg-white shadow-gray-400 shadow-lg flex items-center gap-[10px] rounded-full overflow-hidden px-[20px] relative">
              <IoIosSearch className="w-[25px] h-[25px]" />
              <input
                type="text"
                placeholder="search users..."
                className="w-full h-full p-[10px] outline-0 border-0"
                onChange={(e) => setInput(e.target.value)}
                value={input}
              />
              <RxCross2
                className="w-[25px] h-[25px] cursor-pointer"
                onClick={() => { setSearch(false); setInput(""); }}
              />
            </form>
          )}

          {!search &&
            otherUsers?.map((user) => (
              onlineUsers?.includes(user._id) &&
              <div
                className="relative rounded-full flex justify-center items-center mt-[10px]"
                onClick={() => dispatch(setSelectedUser(user))}
              >
                <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg">
                  <img src={user.image || dp} alt="" className="h-[100%]" />
                </div>
                <span className="w-[12px] h-[12px] rounded-full absolute bg-[#3aff20] bottom-[6px] right-[-1px] shadow-gray-500 shadow-md"></span>
              </div>
            ))}
        </div>
      </div>

      {/* User list */}
      <div className="w-full h-[50%] overflow-auto items-center flex flex-col gap-[20px] mt-[20px]">
        {otherUsers?.map((user) => (
          <div
            className="w-[95%] h-[60px] flex justify-start rounded-full items-center gap-[20px] bg-white shadow-gray-500 shadow-lg cursor-pointer hover:bg-[#b2ccdf]"
            onClick={() => dispatch(setSelectedUser(user))}
          >
            <div className="relative rounded-full flex justify-center items-center mt-[10px]">
              <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg">
                <img src={user.image || dp} alt="" className="h-[100%]" />
              </div>
              {onlineUsers?.includes(user._id) &&
                <span className="w-[12px] h-[12px] rounded-full absolute bg-[#3aff20] bottom-[6px] right-[-1px] shadow-gray-500 shadow-md"></span>}
            </div>
            <h1 className="text-gray-800 font-semibold text-[20px]">{user.name || user.userName}</h1>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Sidebar;
