import React, { useRef, useState } from 'react'
import dp from "../assets/dp.png"
import { IoCameraOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { setUserData } from '../redux/userSlice';
import axios from 'axios';
import { serverUrl } from '../main';

function Profile() {
  let { userData, themeColor } = useSelector(state => state.user)
  let dispatch = useDispatch()
  let navigate = useNavigate()

  let [name, setName] = useState(userData.name)
  let [frontendImage, setFrontendImage] = useState(userData.image || dp)
  let [backendImage, setBackendImage] = useState(null)
  let image = useRef()
  let [saving, setSaving] = useState(false)

  const handleImage = (e) => {
    let file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }

  const handleProfile = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      let formData = new FormData()
      formData.append("name", name)
      if (backendImage) {
        formData.append("image", backendImage)
      }

      let result = await axios.put(`${serverUrl}/api/user/profile`, formData, { withCredentials: true })
      setSaving(false)
      dispatch(setUserData(result.data))
      navigate("/")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='w-full h-[100vh] bg-slate-200 flex flex-col justify-center items-center gap-[20px]'>

      <div className='fixed top-[20px] left-[20px]' onClick={() => navigate("/")}>
        <IoIosArrowRoundBack className='w-[50px] h-[50px] text-gray-600' />
      </div>

      <div
        className='bg-white border-2 shadow-gray-400 shadow-lg relative rounded-full'
        style={{ borderColor: themeColor }}
        onClick={() => image.current.click()}
      >
        <div className='w-[200px] h-[200px] rounded-full overflow-hidden flex justify-center items-center'>
          <img src={frontendImage} alt="" className='h-[100%]' />
        </div>
        <IoCameraOutline className='absolute bottom-8 text-gray-700 right-5 w-[28px] h-[28px]' />
      </div>

      <form
        className='w-[95%] max-w-[500px] flex flex-col gap-[20px] items-center justify-center'
        onSubmit={handleProfile}
      >
        <input type="file" accept='image/*' ref={image} hidden onChange={handleImage} />

        <input
          type="text"
          className="w-[90%] h-[50px] outline-none px-[20px] py-[10px] bg-[white] rounded-lg shadow-gray-200 shadow-lg"
          style={{ borderColor: themeColor, borderWidth: 2 }}
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder='"Enter your name"'
        />

        <input
          type="text"
          className="w-[90%] h-[50px] outline-none px-[20px] py-[10px] bg-[white] rounded-lg shadow-gray-200 shadow-lg text-gray-400"
          style={{ borderColor: themeColor, borderWidth: 2 }}
          value={userData?.userName}
          readOnly
        />

        <input
          type="email"
          className="w-[90%] h-[50px] outline-none px-[20px] py-[10px] bg-[white] rounded-lg shadow-gray-200 shadow-lg text-gray-400"
          style={{ borderColor: themeColor, borderWidth: 2 }}
          value={userData?.email}
          readOnly
        />

        <button
          className='px-[20px] py-[10px] rounded-2xl shadow-gray-400 shadow-lg text-[20px] w-[200px] mt-[20px] font-semibold text-indigo-100 cursor-pointer'
          style={{ backgroundColor: themeColor }}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>

    </div>
  )
}

export default Profile
