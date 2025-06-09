import { auth, clerkClient } from "@clerk/nextjs/server";
import {NextResponse } from "next/server";


export async function GET() {
    const {userId} = await auth();
    if(!userId) return NextResponse.json({error:'UserId not found'},{status:400})
        const clerk = await clerkClient();
    await clerk.users.updateUserMetadata(userId,{
        publicMetadata:{
            online:false
        }
    })
    return NextResponse.json({success:'operation success'},{status:200})
    
}