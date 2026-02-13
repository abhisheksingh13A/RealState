import { Admin, ObjectId } from "mongodb";
import {model, Schema} from "mongoose";

const schema = new Schema({
    username:{
        type:String,
        trim:true,
        require:true,
        unique:true,
        lowercase:true,
    },
    name:{
        type:String,
        trim:true,
        default:"",
    },
    email:{
        type:String,
        trim:true,
        require:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        require:true,
        minLength:23,
    },
    address:{
        type:String,
        default:"",
    },
    company:{
        type:String,
        default:"",
    },
    phone:{
        type:String,
        default:"",
    },
    photo:{},
    role:{
        type:[String],
        default:["Buyer"],
        enum:['Buyer',"Seller","Admin"],

    },
    enquiredProperties:[ {type:ObjectId,ref:""}],
    whishlist:[{type:ObjectId,ref:""}],
    resetCode:{type:String},
},{timestamps:true})

export default model("User",schema)