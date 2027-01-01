import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { Workspace } from "../models/workspace.model.js";
import { User } from "../models/user.model.js";
import mongoose from "mongoose";

const createWorkspace = asyncHandeler(async (req, res) => {
  const { workspace, description } = req.body;

  const clerkId = req.auth().userId;

  const user = await User.findOne({ clerkId });

  if (!user) {
    throw new apiError(404, "User not found");
  }

  // Generate workspace initials
  const words = workspace.trim().split(/\s+/);

  const initials =
    words.length > 1
      ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
      : words[0].slice(0, 2).toUpperCase();

  // Generate random background color
  const hex = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }

  // Create workspace
  const workSpace = await Workspace.create({
    workspace,
    description,
    owner: user._id,
    initials,
    color,
  });

  if (!workSpace) {
    throw new apiError(
      500,
      "Something went wrong while creating the workspace",
    );
  }

  return res
    .status(201)
    .json(new apiResponse(201, "Workspace successfully created", workSpace));
});

const getWorkspace = asyncHandeler(async (req, res) => {
  const { workspace } = req.validatedQuery;

  const clerkId = req.auth().userId;
  console.log(req.auth())
console.log(clerkId)
  const user = await User.findOne({ clerkId });
  if (!user) {
    throw new apiError(404, "user not found");
  }

  const workSpace = await Workspace.findOne({ workspace, owner: user._id });

  if (!workSpace) {
    throw new apiError(404, "workspace not found");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "workspace fetched successfully", workSpace));
});

const updateWorkspace = asyncHandeler(async (req, res) => {
  const { workspaceId } = req.validatedParams;
  const { workspace } = req.validatedBody;
  if (!mongoose.Types.ObjectId.isValid(workspaceId)) {
    throw new apiError(400, "id is not valid");
  }

  const clerkId = req.auth().userId;

  const user = await User.findOne({ clerkId });

  if (!user) {
    throw new apiError(404, "user not found");
  }

  const workSpace = await Workspace.findOneAndUpdate(
    { _id:workspaceId, owner: user._id },
    {
      $set: {
        workspace,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!workSpace) {
   throw new apiError(404, "workspace not found");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "workspace updated successfully", workSpace));
});

const deleteWorkspace=asyncHandeler(async(req,res)=>{
  const {workspaceId}=req.validatedParams

  if(!mongoose.Types.ObjectId.isValid(workspaceId)){
    throw new apiError(401,"id is not valid")
  }

  const clerkId=req.auth().userId

  const user=await User.findOne({clerkId})

  if(!user){
    throw new apiError(404,"user not found")
  }

 const workSpace = await Workspace.deleteOne({_id:workspaceId,owner:user._id})

 if(workSpace.deletedCount === 0){ // checks weather the workspace is deleted or not if deleted it sends {acknowldge:true,deletedCount:1} // and we check on the basis of that 
  throw new apiError(404,"workspace not found")
 }
  return res
  .status(200)
  .json(new apiResponse(200,"workspace deleted successfully",{}))
})

const getAllWorkspace=asyncHandeler(async(req,res)=>{
  const  clerkId=req.auth().userId
  const user=await User.findOne({clerkId})

  if(!user){
    throw new apiError(404,"user not found")
  }

  const workSpace=await Workspace.find({owner:user._id})

  if(!workSpace){
    throw new apiError(404,"workspace not found")
  }

  return res
  .status(200)
  .json(new apiResponse(200,"workSpaces fetched successfully",workSpace))
})

export { createWorkspace, getWorkspace, updateWorkspace,deleteWorkspace,getAllWorkspace };
