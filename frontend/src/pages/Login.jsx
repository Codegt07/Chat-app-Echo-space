import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../main";
import { useDispatch } from "react-redux";
import { setSelectedUser, setUserData } from "../redux/userSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      dispatch(setUserData(result.data));
      dispatch(setSelectedUser(null));

      setEmail("");
      setPassword("");
      setErr("");
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error.response) {
        // backend returned 4xx or 5xx
        setErr(error.response.data?.message || "Backend error");
        console.log("Axios status code:", error.response.status);
        console.log("Backend response data:", error.response.data);
      } else if (error.request) {
        // request made but no response
        setErr("No response from server. Check your network.");
        console.log("No response received:", error.request);
      } else {
        // something else
        setErr(error.message || "An error occurred");
        console.log("Error:", error.message);
      }
    }
  };

  return (
    <div className="w-full h-[100vh] bg-slate-200 flex items-center justify-center">
      <div className="w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[30px]">
        <div className="w-full h-[200px] bg-indigo-500 rounded-b-[30%] shadow-lg flex items-center justify-center">
          <h1 className="text-white font-bold text-[25px]">Login to Echo space</h1>
        </div>

        <form
          className="w-full flex flex-col gap-[20px] items-center"
          onSubmit={handleLogin}
        >
          <input
            type="email"
            placeholder="Email"
            className="w-[90%] h-[50px] outline-none border-2 border-[#6366F1] px-[20px] py-[10px] bg-[white] rounded-lg shadow-gray-200 shadow-lg"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErr("");
            }}
          />

          <div className="w-[90%] h-[50px] border-2 border-[#6366F1] overflow-hidden rounded-lg shadow-gray-200 shadow-lg relative">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              className="w-full h-full outline-none px-[20px] py-[10px] bg-[white]"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErr("");
              }}
            />
            <span
              className="absolute top-[10px] right-[20px] text-[19px] font-semibold text-[#6366f1] cursor-pointer"
              onClick={() => setShow((prev) => !prev)}
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          {err && <p className="text-red-500">{err}</p>}

          <button
            className="px-[20px] py-[10px] bg-[#6366f1] rounded-2xl shadow-gray-200 shadow-lg text-[20px] w-[200px] mt-[20px] font-semibold text-white hover:shadow-inner"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </button>

          <p
            className="cursor-pointer text-[17px]"
            onClick={() => navigate("/signup")}
          >
            Create an account?{" "}
            <span className="text-[#6366f1] font-semibold">Sign up</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

