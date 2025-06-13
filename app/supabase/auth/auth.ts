

import { supabase } from "../client/client"
import { z } from "zod"
import {  User } from "@clerk/nextjs/server"
import { EmailSignInSchema } from "@/app/schemas/Email_Login";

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


export const signInWithEmail = async(data:z.infer<typeof EmailSignInSchema>)=>{
    
    const {error,data:l} = await supabase.auth.signInWithPassword({
        email : data.email,
        password : data.password
    })
    
    return {
        session : l.session,
        error : error
    }
    

}

export const addUserInDB = async(user:User) => {

 const {error} =  await supabase.from('users').insert({
    'userId' : user?.id,
    'username':user?.fullName ?? user.username,
    'email' : user.primaryEmailAddress?.emailAddress,
    'createdAt' : new Date(user.createdAt),
    'provider' : 'google'

   })
   return {error:error}
   



}
export async function checkIfUserExistInDb(userId:string|undefined|null) {
  const {data} = await supabase.from('users').select('userId').eq('userId',userId);
  return !!data?.length;

    
}