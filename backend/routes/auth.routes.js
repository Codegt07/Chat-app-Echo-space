import express from "express";
import { login, logout } from "../controllers/auth.controllers.js";
import { signup } from "../controllers/auth.controllers.js";


const authRouter = express.Router();

authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.get("/logout", logout);

export default authRouter
