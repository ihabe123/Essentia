'use server';

import {clerkClient } from "@clerk/nextjs/server";
import { supabase } from "../supabase/client/client"
export const checkInvitationExist = async(senderId:string,receiverId:string) =>{
 const {data} = await supabase.from('invitations').select('*').eq('senderId',senderId).eq('receiverId',receiverId);
   return !!data?.length;

}
export const sendInvitation = async(senderId:string,receiverId:string)=>{
   const invitationExist = await checkInvitationExist(senderId,receiverId);
   if(!invitationExist){
             const {error,data} = await supabase.from('invitations').insert({
                                         senderId:senderId,
                                         receiverId:receiverId,
                                         created_at:new Date().toISOString(),
                                         status:'pending'

            }).select()
            return {error:error?.message,data}
   }


   
   
    
    
    
    return{error:'Invitation already in process',data:null}

}
export const getInvitations = async(userId:string|undefined) => {
   
  const {data} = await supabase.from('invitations').select('*').eq('receiverId',userId);
  if(data?.length!=0 && data){
    
     const clerk = await clerkClient()
     
    const invitations = await Promise.all(
      data.map(async (inv: InvitationTable) => {
        const sender = await clerk.users.getUser(inv.senderId);

        return {
          imageUrl: sender.imageUrl,
          fullName: sender.firstName,
          status: inv.status,
          online: sender.publicMetadata.online
        };
      })
    )
    return invitations
}else{
return [];

}
  
}