import express from "express";
import {getEvents,createEvent} from "../controllers/event.controller.js";
import {protect} from "../middleware/auth.middleware.js";

const router=express.Router();
router.get("/",getEvents);
router.post("/",protect,createEvent);
export default router;