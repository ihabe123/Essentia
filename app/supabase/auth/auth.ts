
import { EmailSchema } from "@/app/schemas/Email_Login"
import { supabase } from "../client/client"
import { z } from "zod"
// import { CreateAuthCookie } from "../cookies/auth"


export const signInWithGoogle = async() => {
    const {error} = await supabase.auth.signInWithOAuth({
        provider:'google',
        options:{
            redirectTo:'http://localhost:3000/dashboard',
            
        }
    })
   
    return {error:error}
    
    
}


export const signInWithEmail = async(data:z.infer<typeof EmailSchema>)=>{
    
    const {error,data:l} = await supabase.auth.signInWithPassword({
        email : data.email,
        password : data.password
    })
    
    return {
        session : l.session,
        error : error
    }
    

}