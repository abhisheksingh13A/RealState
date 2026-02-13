import jwt from "jsonwebtoken";

import { JWT_SECRET } from "../config";

export const reqireSignin = (req,res,next)=>{
    try{
        const decoded = jwt.verify(req.headers.auth,JWT_SECRET)
        req.user = decoded;
        next();
    } catch(err){
        console.log(err);
        res.status(401).json({
            error:"Invalid or error"
        })
    }
}