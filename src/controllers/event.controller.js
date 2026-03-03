import { supabase } from "../config/supabase.js";

export const getEvents = async(req,res)=>{
  const {data}=await supabase.from("events").select("*");
  res.json(data);
};

export const createEvent = async(req,res)=>{
  const {title,date,location}=req.body;

  const {data,error}=await supabase
    .from("events")
    .insert([{title,date,location}])
    .select();

  if(error) return res.status(400).json({message:error.message});

  res.json(data);
};