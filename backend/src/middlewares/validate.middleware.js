import {apiError} from "../utils/apiError.js"

export const validator=(schema)=>(req,res,next)=>{
      console.log("Content-Type:", req.headers["content-type"]);
    console.log("Request Body:", req.body);
    const result=schema.safeParse({
        body:req.body,
        params:req.params,
        query:req.query
    })  // the data from req.body is passed in the user.validator.js and checked inside it and return the data 
    //returns a result object without throwing a validation error. if used the safeParse

    if(!result.success){
        return res
        .status(200)
        .json(new apiError(400,"validation failed",result.error.issues))
    }

    req.body=result.data.body

    next()
}