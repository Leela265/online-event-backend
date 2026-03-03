import express from "express";
import {bookEvent,myBookings} from "../controllers/booking.controller.js";
import {protect} from "../middleware/auth.middleware.js";

const router=express.Router();
router.post("/",protect,bookEvent);
router.get("/my",protect,myBookings);
export default router;