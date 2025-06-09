import { addUserInDB, checkIfUserExistInDb } from "@/app/supabase/auth/auth";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
;

export async function GET(req:NextRequest) {
  const origin = req.headers.get('origin') || req.headers.get('referer') || ''
  const secret = req.headers.get('api-secret')
  
  if(origin.includes('http://localhost:3000/') && secret === process.env.API_SECRET_KEY){
 
           const {userId} = await auth()
            const userExistInDb = await checkIfUserExistInDb(userId);
      if (!userId) {
      return NextResponse.json({ error: 'User ID not found' }, { status: 401 })
    }
  await (await clerkClient()).users.updateUser(userId,{
  publicMetadata:{
    online:true
  }
 })

    if(userExistInDb) return NextResponse.redirect(new URL('/dashboard',req.url));

    const user = await (await clerkClient()).users.getUser(userId);
    const {error} = await addUserInDB(user);

   if (error) {
    return NextResponse.json({ Error: error.message || 'Unknown error' }, { status: 500 })
   }
    return NextResponse.redirect(new URL('/dashboard',req.url));
  }else{
    return NextResponse.json({Error:'Permission denied'},{status:404})
  }
 
    
   
}
