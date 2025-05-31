'use server';
import { Session } from "@supabase/supabase-js";
import { cookies } from "next/headers";


export const CreateAuthCookie = async(session:Session|null) =>{
const cookieStore = await cookies();
        //Create the necessairy AuthCookies (sessionToken , refreshToken ...)
  if(session?.access_token){
    console.log(session)
      cookieStore.set('refreshToken',session.access_token,{
      httpOnly: true,    
      secure: true,       
      sameSite: 'lax',
      // path: '/',          
      maxAge: session.expires_in,
        
    })
    cookieStore.set('userId',session.user.id,{
      httpOnly: true,    
      secure: true,       
      sameSite: 'lax',
      // path: '/',          
      maxAge: session.expires_in,
        
    })
  }

}