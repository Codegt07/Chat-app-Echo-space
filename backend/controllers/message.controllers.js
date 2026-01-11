

import { uploadOnCloudinary } from "../config/cloudinary.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const Sendmessage=async (req,res)=>{
    try{
        let sender=req.userId
        let {receiver}=req.params
        let {message}=req.body

        let image;
        if(req.file){
          image= await uploadOnCloudinary(req.file.path)
        }

        let conversation=await Conversation.findOne({
          participants:{$all:[sender,receiver]}
        })

        let newMessage=await Message.create({
          sender,receiver,message,image
        })

        if(!conversation){
          conversation=await Conversation.create({
            participants:[sender,receiver],
            messages:[newMessage._id]
          })
        } else{
          conversation.messages.push(newMessage._id)
          await conversation.save()
        }

        const receiverSocketId=getReceiverSocketId(receiver)
        if(receiverSocketId){
          io.to(receiverSocketId).emit("newMessage",newMessage)
        }


        return res.status(201).json(newMessage)
   
    }  catch (error) {
        return res.status(500).json({message:`Send Message error ${error}`})
    }
}

export const getMessages = async (req, res) => {
  try {
    const userId = req.userId; 
    const { receiver } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [userId, receiver] }
    }).populate({
      path: "messages",
      match: { deletedFor: { $ne: userId } }, 
      options: { sort: { createdAt: 1 } }    
    });

    if (!conversation) {
      return res.status(200).json([]); 
    }

    return res.status(200).json(conversation.messages);
  } catch (error) {
    return res.status(500).json({ message: `Get messages error: ${error}` });
  }
};

export const deleteConversationForMe = async (req, res) => {
  try {
    const userId = req.userId; 
    const { chatUserId } = req.params; 

    await Message.updateMany(
      {
        $or: [
          { sender: userId, receiver: chatUserId },
          { sender: chatUserId, receiver: userId },
        ],
      },
      { $addToSet: { deletedFor: userId } }
    );

    return res
      .status(200)
      .json({ message: "Conversation deleted for you successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Delete conversation error: ${error}` });
  }
};
