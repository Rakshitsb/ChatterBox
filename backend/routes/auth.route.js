import express from "express";
import { handleSingnup,handleLogin,handleLogout, uploadProfilePiic, checkAuth, removeProfilePic } from "../controller/auth.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router=express.Router();

router.post('/signup',handleSingnup);
router.post('/login',handleLogin);
router.post('/logout',handleLogout);

router.put('/update-profile-pic',protectRoute,uploadProfilePiic);
router.post('/remove-profile-pic',protectRoute,removeProfilePic);
router.get('/check',protectRoute,checkAuth);

export default router;