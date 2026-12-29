import {asyncHandeler} from "../utils/asyncHandeler.js"
import {apiError} from "../utils/apiError.js"
import {apiResponse} from "../utils/apiResponse.js"
import { verifyWebhook } from "@clerk/express/webhooks";
import { User } from "../models/user.model.js"


const clerkWebhook=asyncHandeler(async(req,res)=>{
    const evt = await verifyWebhook(req,{
        signingSecret:process.env.CLERK_WEBHOOK_SIGNING_SECRET
    })

    const {type,data}=evt

     const{
            id,
            username,
            first_name,
            last_name,
            email_addresses,
            primary_email_address_id
        }=data


    switch(type){
        case "user.created":
       console.log("Email addresses:", email_addresses);
console.log("Primary email ID:", primary_email_address_id);

        const primaryEmail=email_addresses.find((email)=>{
            return email.id == primary_email_address_id
        })

        if(!primaryEmail){
            throw new apiError(400,"primary email not found")
        }

       const fullname =
  [first_name, last_name].filter(Boolean).join(" ") || "New User";

     await User.create({
            clerkId:id,  
            username:username || `user_${Math.floor(Math.random()*10000)}`, // here fallback is used which means alternative value 
            email:primaryEmail.email_address,
            fullname,
        })

        break

        case "user.updated":
            const updateEmail=email_addresses.find((email)=>{
                return email.id == primary_email_address_id
            })

            if(!updateEmail){
                throw new apiError(400,"updated email not found")
            }
            const updatedName=[first_name,last_name]
            .filter(Boolean)
            .join(" ")

            await User.findOneAndUpdate(
                {clerkId:id},
                {
                    $set:{
                        fullname:updatedName ,
                        email:updateEmail.email_address,
                        username:username || "new_user"
                    }
                },
                {
                    returnDocument:"after",
                    runValidators:true
                }
            )
        break

        case "user.deleted":
            await User.findOneAndDelete({clerkId:id}) // here we pass an object 
        break

        default:
            console.log("unhandeled clerk event",type)
    }

    return res
    .status(200)
    .json(new apiResponse(200,
        "webhook created sucessfully",{}
    ))
})

export {
    clerkWebhook
}