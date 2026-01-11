import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middlewares/isAuth.js"; 
const router = express.Router();

router.post("/block/:id", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user.blockedUsers.includes(req.params.id)) {
      user.blockedUsers.push(req.params.id);
      await user.save();
    }
    res.status(200).json({ message: "User blocked" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/unblock/:id", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.blockedUsers = user.blockedUsers.filter(
      (u) => u.toString() !== req.params.id
    );
    await user.save();
    res.status(200).json({ message: "User unblocked" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
