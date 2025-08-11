import express from "express";
import { getMessages, getUserForSideBar, sendMessages } from "../controller/messg.controller.js";


const router=express.Router();

router.get('/users',getUserForSideBar);
router.get("/:id",getMessages);

router.get("/send/:id",sendMessages);

export default router;