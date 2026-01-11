import React, { useEffect, useRef } from 'react';
import dp from "../assets/dp.png";
import { useSelector } from 'react-redux';

function ReceiverMessage({ image, message }) {
  const scroll = useRef();
  const { selectedUser, themeColor } = useSelector(state => state.user);

  useEffect(() => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  
  const handleImageScroll=()=>{
     scroll?.current.scrollIntoView({ behavior: "smooth" })
      }

  return (
    <div className='flex items-start gap-[10px]'>

      {/* Receiver image */}
      <div className="w-[25px] h-[25px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer">
        <img src={selectedUser.image || dp} alt="" className="h-[100%]" />
      </div>

      {/* Message box */}
       <div
  ref={scroll}
  className="relative w-fit max-[500px] px-[10px] py-[5px] text-[17px] text-white rounded-tl-none rounded-2xl shadow-gray-400 shadow-lg"
  style={{ backgroundColor: themeColor }}
>
  <div className="absolute inset-0 bg-black/20 rounded-tl-none rounded-2xl z-0 pointer-events-none"></div>

  <div className=" z-10 flex flex-col gap-[6px]">
      {image && (
      <img
        src={image}
        alt=""
        onLoad={handleImageScroll}
        className="w-[150px] rounded-lg block"
      />
      )}

    {message && (
      <span className="relative z-10">
        {message}
      </span>
    )}
     </div>
   </div>




      </div>
  );
}

export default ReceiverMessage;
