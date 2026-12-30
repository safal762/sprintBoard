import mongoose,{Schema} from "mongoose"

const workspaceSchema= new Schema({
    workspace:{
        type:String,
        required:[true,"workspace name is required"],
        trim:true
    },
    description:{
        type:String,
        trim:true,
        default:""
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    initials:{
        type:String,
        required:true
    },
    color:{
        type:String,
        required:"true"
    }
},{timestamps:true})

export const Workspace=mongoose.model("Workspace",workspaceSchema)