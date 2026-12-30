
import UserModel from "./user.model.js";
import bcrypt  from "bcrypt";
import jwt from "jsonwebtoken";
import { SendMail as sendMail } from "../utils/mail.js";
import { otpTemplate } from "../utils/otp.template.js";

export const  createUser =async(req,res)=>{
    try{
        const data =req.body;
        const user = new UserModel(data);
        await user.save();
        res.json(user);
        

    }catch(err){
        res.status(500).json({message:err.message})
    }
}

export const  SendMail =async(req,res)=>{
    try{

        const { email } = req.body;
        const OTP =generateOTP();
        if (!email) {
            return res.status(400).json({message:"Email is required"});
        }

        const sent = await sendMail(email,"OTP For Signup","<h1>123456</h1>",otpTemplate(OTP));
        if (!sent) {
            return res.status(502).json({message:"Unable to send email"});
        }

        res.json({
            message :"Email sent successfully",
            otp :OTP,
            success : true
        });
        

    }catch(err){
        res.status(500).json({message:err.message})
    }
}

const createToken = async (user) =>{
    const payload ={
        id :user._id,
        fullname:user.fullname,
        email :user.email,
        role : user.role
    }

     const token = await jwt.sign(payload,process.env.AUTH_SECRET,{expiresIn:"1d"});
     return token;

}

export const login =async(req,res)=>{
    try{
        const {email, password} =req.body;
        const  user = await UserModel.findOne({email})
        if(!user)
            return res.status(404).json({message:"User not found!"});
        const isLoged =await bcrypt.compare(password,user.password)
        if(!isLoged)
            return res.status(401).json({message:"Incorrect pasword!"});

       const token = await createToken(user);
      res.cookie("authToken", token, {
      maxAge: 86400000,
      domain: process.env.ENVIRONMENT === "DEV" ? "localhost" : process.env.DOMAIN,
      secure: process.env.ENVIRONMENT === "DEV" ? false : true,
      httpOnly: true,
      sameSite: "lax"
});
       res.json({message : "login success"});

    }catch (err) {
    console.log("SEND MAIL ERROR:", err);
    console.log("ERROR MESSAGE:", err.message);

    return res.status(500).json({
        success: false,
        message: err.message
    });
}
}