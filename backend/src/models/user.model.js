import mongoose ,{Schema} from "mongoose"

const userSchema= new Schema({
    clerkId:{
        type:String,
        unique:true,
        required:true
    },
    username:{
        type:String,
        required:[true,"username is required"],
        unique:true,
        lowercase:true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true,
        lowercase:true
    },
    fullname:{
        type:String,
        required:[true,"fullname is required"],
    }
},{timestamps:true})

export const User=mongoose.model("User",userSchema)