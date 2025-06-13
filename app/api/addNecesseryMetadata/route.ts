
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";


export async function GET(){
    const {sessionId,userId} = await auth()
    const clerk =  await clerkClient()
    if(sessionId && userId){
        const session = await clerk.sessions.getSession(sessionId);
        // await fetch('http://ip-api.com/json/')
        const userCountry = session.latestActivity?.ipAddress;
        const city = session.latestActivity?.city
         await clerk.users.updateUserMetadata(userId,{
            privateMetadata:{
                country:userCountry,
                city:city
            }
        })

        return NextResponse.json({userCountry},{status:201});

    }
     return NextResponse.json({error:'Operation failed'},{status:400});

}