import * as config from "../config.js"
import jwt from "jsonwebtoken"
import { emailTemplate } from "../helpers/email.js";

import { hashedPassword,comparePassword } from "../helpers/auth.js";
import User from "../models/auth.js"
import { nanoid } from "nanoid";

export const welcome = (req,res)=>{
    res.json({
        data:"hello hiissv ",
    });
}
export const preRegister = async (req,res)=>{
    try {
        //console.log(req.body)
        const {email,password} =req.body;
        const token = jwt.sign({email,password},config.JWT_SECRET,{
            expiresIn:"1h",
        });
        config.AWSSES.sendEmail(emailTemplate(email,``,"Activate your account"),(err,data))
        if (err) {
            console.log(err)
            return res.json(false)
        } else {
            return res.json(true)
        }
    } catch (error) {
        console.log(err)
        return res.json({
            error:"Something went wrong!.try.. next time",
        });
    }
    
};

export const register = async (req,res)=>{
    try {
       // console.log(req.body)
       const {email,password} = jwt.verify(req.body.token,config.JWT_SECRET);
        const hashedPassword = await hashedPassword(password) 
        const user = await new User({
            username:nanoid(6),
            email,
            password:hashedPassword,
        }).save();

        const token = jwt.sign({_id: user._id},config.JWT_SECRET,{expiresIn:"1h",});
        const refreshToken = jwt.sign({_id: user._id},config.JWT_SECRET,{expiresIn:"7d",});

        user.password = undefined;
        user.resetCode = undefined;

        return res.json({
            token,
            refreshToken,
            user,
        });

    } catch (err) {
        console.log(err)
        return res.json({error:"Something went wrong!.try.. next time",})
    }
}