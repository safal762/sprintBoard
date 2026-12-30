import { getAuth } from "@clerk/express";
import { apiError } from "../utils/apiError.js";

export const verifyAuth=(req,res,next)=>{
    const {isAuthenticated}=getAuth(req) // gets the valid authentication information atteched by clerkMiddleware


    if(!isAuthenticated){ // checks weather the user is authenticated or not 
        throw new apiError(401,"unauthorized request")
    }
    next()
}