console.log("🔥 SOCKET SERVER BOOTED 🔥");

import http from "http";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";

const app = express();

app.set("trust proxy", 1);

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "https://chat-app.onrender.com");
  res.header("Access-Control-Allow-Credentials", "true");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});


// EXPRESS CORS (FOR REST APIS)
app.use(cors({
  origin: "https://chat-app-echo-space-1.onrender.com",
  credentials: true,
}));

app.options("*", cors({
  origin: "https://chat-app-echo-space-1.onrender.com",
  credentials: true,
}));

const server = http.createServer(app);

// SOCKET.IO CORS (VERY IMPORTANT)
const io = new Server(server, {
  cors: {
    origin: "https://chat-app-echo-space1.onrender.com",
    credentials: true,
  },
});

const userSocketMap = {};

export const getReceiverSocketId = (receiver) => {
  return userSocketMap[receiver];
};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  if (userId) {
    userSocketMap[userId] = socket.id;
  }

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { app, server, io };

