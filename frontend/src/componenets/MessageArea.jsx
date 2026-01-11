import React, { useEffect, useRef, useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.png";
import { useDispatch, useSelector } from "react-redux";
import {
  addBlockedUser,
  removeBlockedUser,
  setSelectedUser,
  setThemeColor,
} from "../redux/userSlice";
import { RiEmojiStickerLine, RiMore2Line, RiSendPlane2Fill } from "react-icons/ri";
import { FaImages } from "react-icons/fa6";
import EmojiPicker from "emoji-picker-react";
import SenderMessage from "./SenderMessage";
import ReceiverMessage from "./ReceiverMessage";
import { serverUrl } from "../main";
import axios from "axios";
import { setMessages } from "../redux/messageSlice";

function MessageArea() {
  const { selectedUser, userData, socket, themeColor, blockedBy } = useSelector(
    (state) => state.user
  );
  const { messages } = useSelector((state) => state.message);
  const dispatch = useDispatch();

  const [toast, setToast] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [input, setInput] = useState("");
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const blockedUsers = useSelector((state) => state.user.blockedUsers);

  const image = useRef();
  const messagesEndRef = useRef(null);
  const optionsRef = useRef(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.length === 0 && backendImage === null) return;

    try {
      const formData = new FormData();
      formData.append("message", input);
      if (backendImage) formData.append("image", backendImage);

      const result = await axios.post(
        `${serverUrl}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true }
      );

      dispatch(setMessages([...messages, result.data]));

      setInput("");
      setFrontendImage(null);
      setBackendImage(null);
      if (image.current) image.current.value = "";
    } catch (error) {
      console.log(error);
    }
  };

  const onEmojiClick = (emojiData) => {
    setInput((prev) => prev + emojiData.emoji);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    socket.on("newMessage", (mess) => {
      dispatch(setMessages([...messages, mess]));
    });
    return () => socket.off("newMessage");
  }, [messages, dispatch, socket]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (optionsRef.current && !optionsRef.current.contains(event.target)) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleDeleteConversation = async () => {
    if (!selectedUser) return;
    try {
      await axios.delete(`${serverUrl}/api/message/conversation/${selectedUser._id}`, {
        withCredentials: true,
      });
      dispatch(setMessages([]));
      setShowDeleteModal(false);
      setToast("Conversation deleted");
      setTimeout(() => setToast(""), 3000);
    } catch (error) {
      console.log("Delete conversation error:", error);
      setToast("Error deleting conversation");
      setTimeout(() => setToast(""), 3000);
    }
  };

  return (
    <div
      className={`lg:w-[70%] relative ${
        selectedUser ? "flex" : "hidden"
      } lg:block w-full h-full bg-slate-100 border-l-2 border-gray-300`}
    >
      {selectedUser ? (
        <div className="w-full h-[90vh] flex flex-col">
          {/* HEADER */}
          <div
            className="w-full h-[100px] rounded-b-[30px] shadow-lg flex gap-[20px] items-center shadow-gray-400 px-[20px] relative"
            style={{ backgroundColor: themeColor }}
          >
            <div
              className="cursor-pointer"
              onClick={() => {
                dispatch(setSelectedUser(null));
                setFrontendImage(null);
                setBackendImage(null);
                setInput("");
                if (image.current) image.current.value = "";
              }}
            >
              <IoIosArrowRoundBack className="w-[40px] h-[40px] text-white" />
            </div>

            {/* Profile */}
            <div className="w-[50px] h-[50px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg cursor-pointer">
              <img src={selectedUser?.image || dp} alt="profile" className="h-full" />
            </div>

            <h1 className="text-white font-semibold text-[20px]">
              {selectedUser.name || selectedUser.userName}
            </h1>

            <div ref={optionsRef} className="absolute right-5 top-1/2 transform -translate-y-1/2">
              <button
                onClick={() => setShowOptions((prev) => !prev)}
                className="flex items-center justify-center w-10 h-10 rounded-full shadow-lg hover:brightness-90"
                style={{ backgroundColor: themeColor }}
                title="Options"
              >
                <RiMore2Line className="text-white text-xl" />
              </button>

              {showOptions && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg z-50 border">
                  <button
                    onClick={() => {
                      setShowDeleteModal(true);
                      setShowOptions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-red-500 hover:text-white rounded-t-lg transition-colors duration-200"
                  >
                    Delete Chat
                  </button>

                  {blockedUsers.includes(selectedUser?._id) ? (
                    <button
                      onClick={() => {
                        dispatch(removeBlockedUser(selectedUser._id));
                        setShowOptions(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-green-500 hover:text-white rounded-b-lg transition-colors duration-200"
                    >
                      Unblock User
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        dispatch(addBlockedUser(selectedUser._id));
                        setShowOptions(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-800 hover:text-white rounded-b-lg transition-colors duration-200"
                    >
                      Block User
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* MESSAGES */}
          <div className="w-full flex-1 flex flex-col py-[30px] px-[20px] overflow-auto gap-[20px]">
            {messages.filter(
              (mess) =>
                (mess.sender === userData._id && mess.receiver === selectedUser._id) ||
                (mess.sender === selectedUser._id && mess.receiver === userData._id)
            ).length > 0 ? (
              messages
                .filter(
                  (mess) =>
                    (mess.sender === userData._id && mess.receiver === selectedUser._id) ||
                    (mess.sender === selectedUser._id && mess.receiver === userData._id)
                )
                .map((mess) =>
                  mess.sender === userData._id ? (
                    <SenderMessage key={mess._id} image={mess.image} message={mess.message} />
                  ) : (
                    <ReceiverMessage key={mess._id} image={mess.image} message={mess.message} />
                  )
                )
            ) : (
              <div className="flex justify-center items-center h-full text-gray-500 text-lg">
                No messages yet. Start the conversation!
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          
          {toast && (
            <div
              className="fixed bottom-5 right-5 px-4 py-2 rounded-lg shadow-lg z-50"
              style={{
                backgroundColor: "#ffffff",
                border: `2px solid ${themeColor}`,
                color: themeColor,
              }}
            >
              {toast}
            </div>
          )}

          {frontendImage && (
            <div className="absolute bottom-[100px] right-[20%]">
              <img src={frontendImage} alt="preview" className="w-[80px] rounded-lg shadow-lg" />
              <span
                className="absolute top-[-5px] right-[-5px] w-[20px] h-[20px] rounded-full bg-red-500 text-white flex justify-center items-center cursor-pointer"
                onClick={() => {
                  setFrontendImage(null);
                  setBackendImage(null);
                  if (image.current) image.current.value = "";
                }}
              >
                &times;
              </span>
            </div>
          )}

          {/* MESSAGE INPUT */}
          <div className="w-full lg:w-[70%] h-[100px] fixed bottom-[20px] flex items-center justify-center">
            <form
              className="w-[95%] lg:w-[70%] max-w-[70%] h-[60px] rounded-full shadow-gray-400 shadow-lg flex items-center justify-center gap-[20px] px-[20px]"
              style={{ backgroundColor: themeColor }}
              onSubmit={handleSendMessage}
            >
              <div onClick={() => setShowPicker((prev) => !prev)}>
                <RiEmojiStickerLine className="w-[25px] h-[25px] text-white cursor-pointer" />
              </div>

              <input type="file" accept="image/*" ref={image} hidden onChange={handleImage} />

              <input
                type="text"
                placeholder={
                  blockedUsers.includes(selectedUser?._id)
                    ? "You have blocked this user"
                    : blockedBy.includes(selectedUser?._id)
                    ? "You cannot message this user"
                    : "Type your Message..."
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={
                  blockedUsers.includes(selectedUser?._id) || blockedBy.includes(selectedUser?._id)
                }
                className="w-full h-full px-[10px] outline-none border-0 text-[19px] text-white placeholder-white"
                style={{ backgroundColor: themeColor }}
              />

              <div onClick={() => image.current.click()}>
                <FaImages className="w-[25px] h-[25px] text-white cursor-pointer" />
              </div>

              <button
                type="submit"
                disabled={
                  blockedUsers.includes(selectedUser?._id) ||
                  blockedBy.includes(selectedUser?._id) ||
                  (input.length === 0 && backendImage === null)
                }
              >
                <RiSendPlane2Fill className="w-[25px] h-[25px] text-white cursor-pointer" />
              </button>
            </form>
          </div>

          {showPicker && (
            <div className="absolute bottom-[120px] left-[20px] z-[50]">
              <EmojiPicker width={250} height={350} onEmojiClick={onEmojiClick} />
            </div>
          )}

          {showDeleteModal && (
            <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
              <div className="bg-white rounded-lg p-6 w-[300px] flex flex-col items-center gap-4">
                <h2 className="text-xl font-semibold text-center">Delete this conversation?</h2>
                <p className="text-gray-600 text-center">This will remove the chat from your side only.</p>
                <div className="flex gap-4">
                  <button
                    onClick={handleDeleteConversation}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="px-4 py-2 bg-gray-300 text-black rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-xl font-semibold">Welcome to Echo Space</h1>
          <span className="text-gray-500">Chat in your Space</span>
        </div>
      )}

      {!selectedUser && (
        <div className="fixed top-10 right-10 flex flex-row gap-3 z-50">
          {["#6366f1", "#22c55e", "#20c7ff"].map((color) => (
            <div
              key={color}
              onClick={() => {
                dispatch(setThemeColor(color));
                localStorage.setItem("themeColor", color);
              }}
              className="w-8 h-8 rounded-full cursor-pointer shadow-lg"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MessageArea;
