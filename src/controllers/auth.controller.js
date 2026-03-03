import bcrypt from "bcryptjs";
import { supabase } from "../config/supabase.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async(req,res)=>{
  const {name,email,password}=req.body;
  const hash = await bcrypt.hash(password,10);

  const {data,error}=await supabase
    .from("users")
    .insert([{name,email,password_hash:hash,role:"user"}])
    .select()
    .single();

  if(error) return res.status(400).json({message:error.message});

  res.json({token:generateToken(data), user:data});
};

export const login = async(req,res)=>{
  const {email,password}=req.body;

  const {data}=await supabase
    .from("users")
    .select("*")
    .eq("email",email)
    .single();

  if(!data) return res.status(400).json({message:"User not found"});

  const valid = await bcrypt.compare(password,data.password_hash);
  if(!valid) return res.status(400).json({message:"Invalid password"});

  res.json({token:generateToken(data), user:data});
};