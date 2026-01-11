import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";


function Signup() {
  let navigate=useNavigate()
  let[show,setshow]=useState(false)
  let[userName,setUsername]=useState("")
  let[email,setEmail]=useState("")
  let[password,Setpassword]=useState("")
  let[loading,setLoading]=useState(false)
  let[err,setErr]=useState("")
  let dispatch=useDispatch()
 let {userData} =useSelector(state=>state.user)
  console.log(userData)


  const handleSignup= async (e)=>{
      e.preventDefault()
      setLoading(true)
      try{
        let result=await axios.post(`${serverUrl}/api/auth/signup`,{
            userName,email,password
        },{withCredentials:true})
        dispatch(setUserData(result.data))
        navigate("/profile")
        setEmail("")
        Setpassword("")
        setLoading(false)
        setErr("")
        
      } catch (error) {
  console.log("Axios status code:", error.response?.status);
  console.log("Backend response data:", error.response?.data);
  setLoading(false)
  setErr(error?.response?.data?.message)
}

  }
  return(
   <div className="w-full h-[100vh] bg-slate-200 flex items-center justify-center">
  <div className="w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[30px]">
    <div className="w-full h-[200px] bg-indigo-500 rounded-b-[30%] shadow-lg flex items-center justify-center">
    <h1 className="text-white font-bold text-[25px] ">Welcome to Echo space</h1>
      </div>

    <form className="w-full flex flex-col gap-[20px] items-center" onSubmit={handleSignup}>
      <input type="text" placeholder="username" className="w-[90%] h-[50px] outline-none border-2 border-[#6366F1] px-[20px] py-[10px] bg-[white] rounded-lg shadow-gray-200 shadow-lg  " onChange={(e)=>setUsername(e.target.value)} value={userName}/>
      <input type="email" placeholder="email " className="w-[90%] h-[50px] outline-none border-2 border-[#6366F1] px-[20px] py-[10px] bg-[white] rounded-lg shadow-gray-200 shadow-lg " onChange={(e)=>setEmail(e.target.value)}value={email} />
      <div className="w-[90%] h-[50px] border-2 border-[#6366F1] overflow-hidden rounded-lg  shadow-gray-200 shadow-lg relative ">
      <input type= {`${show?"text":"password"}`} placeholder="password" className="w-full h-full outline-none  px-[20px] py-[10px] bg-[white] " onChange={(e)=>Setpassword(e.target.value)} value={password}/>
      <span className="absolute top-[10px] right-[20px] text-[19px] font-semibold text-[#6366f1] cursor-pointer" onClick={()=>setshow(prev=>!prev)}>{`${show?"Hide":"show"}`}</span>
      </div>
      {err &&<p>{err}</p>}
      <button className="px-[20px] py-[10px] bg-[#6366f1] rounded-2xl shadow-gray-200 shadow-lg text-[20px] w-[200px] mt-[20px] font-semibold text-white hover:shadow-inner" disabled={loading}>{loading?"Loading...":"Signup"} </button>
      <p className="cursor-pointer text-[17px]" onClick={()=>navigate("/login")}>Already Have An Account ? <span className="text-[#6366f1] text-[semibold]"> Login </span> </p>
    </form>
  </div>
  
</div>

  )
}

export default Signup;
