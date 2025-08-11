import cloudinary from "../lib/cloudinary.js";
import Message from "../models/message.modes.js";
import User from "../models/user.js";

export const getUserForSideBar= async(req,res)=>{
    try {
        const userId=req.body.userId;
        const fiterUsers=await User.find({_id:{$ne:userId}}).select("-password");
        res.status(200).json(fiterUsers);
    } catch (error) {
        console.log("error in getuser controller",error);
        res.status(500)
        .json({
            message:"Internal Server Error",
        });
    }

}

export const getMessages=async(req,res)=>{
    try {
        const {id:chatReceiverId}=req.params;
        const chatSenderId=req.body.userId;
        const messages=await Message.find({
            $or:[
                {senderId:chatSenderId,receiverId:chatReceiverId},
                {senderId:chatReceiverId,receiverId:chatSenderId},
            ],
        });
        res.status(200).json(messages);
    } catch (error) {
        console.log("error in getMesage controller",error);
        res.status(500)
        .json({
            message:"Internal Server Error",
        });
    }
} 

export const sendMessages=async(req,res)=>{

try {
    const{text,image}=req.body;
    const {id:receiverId}=req.params;
    const senderId=req.body.userId;

    //hande img image if image take it upload to clodnary n then take a url of it nd thn save it to mongo db
    let imageUrl;
    if(image){
        const cloudinaryRes=await cloudinary.uploader.upload(image);
        const imageUrl=cloudinaryRes.secure_url;
    };
    const newMessage=new Message({
        senderId,
        receiverId,
        text,
        image:imageUrl,
    });
    await newMessage.save();
    //todo socet.io

    res.status(201).json(newMessage);
} catch (error) {
    console.log("error in sendMessage controller",error);
    res.status(500)
    .json({
        message:"Internal Server Error",
    });
}
}