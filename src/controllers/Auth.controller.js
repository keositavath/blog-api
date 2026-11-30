import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";


export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist)
      return res
        .status(400)
        .json({ sucess: false, error: "User is ready exist!" });

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      email,
      password: hashPassword,
    });
    await newUser.save();
    res.status(201).json({
      sucess: true,
      message: "User sign up successfully!",
      newUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      sucess: false,
      error: error.message,
    });
  }
};

export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email:email });
    if (!user)return res.status(401).json({ sucess: false, error: "Invalid email or password" });
    const isMacthPassword = await bcrypt.compare(password, user.password);
    if (!isMacthPassword)return res.status(401).json({ sucess: false, error: "Invalid email or password" });

    user.password=undefined
    // generate token
    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{expiresIn:process.env.JWT_EXPIRE})
    res.cookie('token',token,{
      httpOnly:true,
      secure:false,
      sameSite:"lax",
      maxAge:1*24*60*60*1000
    });

    res.status(200).json({
      sucess:true,
      message:"Sign in sucessfully!",
      user
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      sucess: false,
      error: error.message,
    });
  }
};

export const signOut = async (req,res) =>{
  try{
    res.clearCookie('token', {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
   res.status(200).json({
      sucess:true,
      message:"Sign out sucessfully!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      sucess: false,
      error: error.message,
    });
  }
};

