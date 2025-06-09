import { clerkClient } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    const body = await req.json()
    const {userId} = body;
   const clerk = await clerkClient()
   const metadata = (await clerk.users.getUser(userId)).publicMetadata;
   if(metadata){
    return NextResponse.json({metadata})
   }
   return NextResponse.json({status:'waiting...'})
    
}