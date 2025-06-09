import { clerkClient} from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";


export  async function GET(req:NextRequest){
   
     const origin = req.headers.get('origin') || req.headers.get('referer') || ''
  const secret = req.headers.get('api-secret');
  
  
  if(origin.includes('http://localhost:3000/') && secret === process.env.API_SECRET_KEY){
    const clerk = await clerkClient()
    const users = await clerk.users.getUserList();
    // const filtredOnes = users.data.filter(u => u.id !== currentUserId)
    return NextResponse.json({
       users:users.data,
       total:users.totalCount,
       
    },{status:200})
}else{
    return NextResponse.json({Error:'Permission denied'},{status:404})
}
}