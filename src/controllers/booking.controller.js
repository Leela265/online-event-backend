import { supabase } from "../config/supabase.js";

export const bookEvent = async(req,res)=>{
  const {eventId}=req.body;

  const {error}=await supabase
    .from("bookings")
    .insert([{user_id:req.user.id,event_id:eventId}]);

  if(error) return res.status(400).json({message:"Already Booked"});

  res.json({message:"Booked Successfully"});
};

export const myBookings = async(req,res)=>{
  const {data}=await supabase
    .from("bookings")
    .select("events(*)")
    .eq("user_id",req.user.id);

  res.json(data);
};