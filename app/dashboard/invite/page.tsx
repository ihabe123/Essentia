'use client'

import UserInviteSkel from "@/components/skeletons/UserInviteSkel"
import UserInvite from "@/components/User/UserInvite"
import { useUser } from "@clerk/nextjs"

import { User } from "@clerk/nextjs/server"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"


const page = () => {
// eslint-disable-next-line react-hooks/rules-of-hooks
const queryClient = useQueryClient()
// eslint-disable-next-line react-hooks/rules-of-hooks
  const {user:currentUser} = useUser()
    const fetshUsers = async()=>{
         const res = await fetch('http://localhost:3000/api/getUsers',{
        method:'GET',     
        headers:{
            'origin' :'http://localhost:3000/',
        'api-secret':process.env.API_SECRET_KEY || ''
        }
    })

      if(res.status !=404){
        const data:{users:User[],total:number} = await res.json()
        return data
      }   
    }
 // eslint-disable-next-line react-hooks/rules-of-hooks
 const usersList = useQuery({
  queryKey:['users'],
  queryFn:fetshUsers
 })

 // eslint-disable-next-line react-hooks/rules-of-hooks
 useEffect(()=>{
   if (
  
    usersList.data 
    
  ){
   const filteredList = usersList.data?.users.filter(user => user.id !== currentUser?.id);
   queryClient.setQueryData(['users'],{
    ...usersList.data,
    users: filteredList
   });
 }
 },[currentUser?.id, queryClient, usersList.data, usersList.isFetched])
 
 
 
  return (
    <section className="w-full h-full p-10">
      <main className="grid grid-cols-1 gap-4">
        {usersList.isLoading ? <>
        <UserInviteSkel/>
        <UserInviteSkel/>
        <UserInviteSkel/>
        <UserInviteSkel/>
        <UserInviteSkel/>
          </>: usersList.data?.users.map((user,index)=>(
            <UserInvite user={user} key={index}/>
          ))}

      </main>

    </section>
    
  )
}

export default page