import React, { useEffect, useRef } from 'react';
import dp from "../assets/dp.png";
import { useSelector } from 'react-redux';

function SenderMessage({ image, message }) {
  const scroll = useRef();
  const { userData, themeColor } = useSelector(state => state.user);

  useEffect(() => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  const handleImageScroll=()=>{
     scroll?.current.scrollIntoView({ behavior: "smooth" })
      }

  return (
    <div className='flex items-start gap-[10px]'>

      
        
      <div
        ref={scroll}
        className='w-fit max-[500px] px-[20px] py-[5px] text-[17px] text-white rounded-tr-none rounded-2xl relative ml-auto right-0 shadow-gray-400 shadow-lg gap-[10px]'
        style={{ backgroundColor: themeColor }}
      >
        {image && <img src={image} alt='' className='w-[150px] rounded-lg' onLoad={handleImageScroll} />}
        {message && <span>{message}</span>}
      </div>

      {/* Sender img */}
      <div className="w-[25px] h-[25px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer">
        <img src={userData.image || dp} alt="" className="h-[100%]" />
      </div>
        
    </div>
  );
}

export default SenderMessage;
