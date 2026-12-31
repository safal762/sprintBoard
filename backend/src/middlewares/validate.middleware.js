import {apiError} from "../utils/apiError.js"

export const validator=(schema)=>(req,res,next)=>{

    const result=schema.safeParse({
        body:req.body ?? {},
        params:req.params ?? {},
        query:req.query ?? {}
    })  // the data from req.body is passed in the user.validator.js and checked inside it and return the data 
    //returns a result object without throwing a validation error. if used the safeParse

    if(!result.success){
        return res
        .status(200)
        .json(new apiError(400,"validation failed",result.error.issues))
    }

     req.validatedBody = result.data.body;
     req.validatedParams = result.data.params;
     req.validatedQuery = result.data.query;

    next()
}