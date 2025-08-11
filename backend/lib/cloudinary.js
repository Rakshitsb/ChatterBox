import {v2 as cloudinary} from "cloudinary";

import {config} from "dotenv";

config();//done to use the variables for coudinary saved in dotenv

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_NAME,
    api_key:process.env.CLOUDINARY_APIKEY,
    api_secret:process.env.CLOUDINARY_API_SEC,
});

export default cloudinary;