import User from '../models/user.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cloudinary from '../lib/cloudinary.js';

export const handleSingnup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400)
                .json({ message: 'user already exists' })
        }
        const newUser = new User({ name, email, password });
        newUser.password = await bcrypt.hash(password, 10);
        await newUser.save();
        res.status(201).json({
            message: 'signup sucess',
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
        })

    } catch (error) {
        console.error("Error in signup controller:", error); // Log the actual error

        res.status(500).json({
            message: "Internal server error",
            error: error.message, // Return the error message in the response
            success: false,
        });
    }

}

export const handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400)
                .json({ message: 'Invalid Credentials' })
        }
        //rehashing password
        const isEqual = await bcrypt.compare(password, user.password);

        if (!isEqual) {
            return res.status(400)
                .json({ message: "Ivalid Password" });
        }

        //jwt token creation 
        const jwtToken = jwt.sign(
            { userId: user._id },
            process.env.JWT_SEC,
            { expiresIn: '24h' }
        )
        //send cookie
        res.cookie("jwt", jwtToken, {
            maxAge: 24 * 60 * 60 * 1000,//convert to millisec
            httpOnly: true, // prevent XSS attacks cross-site scripting attacks
            sameSite: "strict", // CSRF attacks cross-site request forgery attacks
            secure: process.env.NODE_ENV !== "development",
        })

        res.status(201).json({
            message: 'Login sucess',
            _id: user._id,
            name: user.name,
            jwtToken,
        })

    } catch (error) {
        console.log('error in the login conroller', error);
        res.status(500)
            .json({
                message: "internal server error ",
                sucess: false
            });
    }
}

export const handleLogout = (req, res) => {
    try {
        res.cookie("jwt", " ", { maxAge: 0 });
        res.send('logged out');
    } catch (error) {
        res.status(500)
            .json({
                message: "internal server error ",
                sucess: false
            });
    }
}

export const uploadProfilePiic = async (req, res) => {
    try {
        const { profilePic } = req.body;
        const userId = req.body.userId;

        if (!profilePic) {
            return res.status(400)
                .json({
                    message: "Profile pic required",
                })
        }

        const uploadToCloudniaryRes = await cloudinary.uploader.upload(profilePic);//upload it in coudinary and get a link 
        // console.log("Cloudinary Response:", uploadToCloudniaryRes); // Debugging
        const updateUserInMongo = await User.findByIdAndUpdate(
            userId,
            { profilePic: uploadToCloudniaryRes.secure_url },
            { new: true }
        );
        if (!updateUserInMongo) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(updateUserInMongo);
    } catch (error) {
        console.log("error in update profile:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const removeProfilePic= async(req,res)=>{
try {
    const userId = req.body.userId;
    const updateUserInMongo = await User.findByIdAndUpdate(
        userId,
        { profilePic:""},
    );
    if (!updateUserInMongo) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(updateUserInMongo);
} catch (error) {
    console.log("error in remove profile:", error);
    res.status(500).json({ message: "Internal server error" });
}

}

export const checkAuth = (req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        console.log("Error in checkAuth controller", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};