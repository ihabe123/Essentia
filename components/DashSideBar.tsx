'use client'
// import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from './ui/sidebar'
import Image from 'next/image'
import { House, Inbox, LogOut, Plus, UserRoundPlus } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent,DropdownMenuItem,DropdownMenuLabel,DropdownMenuSeparator,DropdownMenuTrigger } from './ui/dropdown-menu'
import { useClerk, useUser } from '@clerk/nextjs'
import { Avatar, AvatarImage } from './ui/avatar'
import { checkIfUserExistInDb } from '@/app/supabase/auth/auth'
import { redirect } from 'next/navigation'
import { toast } from 'sonner'

// import { Button } from './ui/button'
const DashSideBar = () => {
  const {signOut} = useClerk()
  const {user} = useUser()
  

  return (
   <aside className='border-r border-slate-300 shadow w-[280px] pt-5 px-2 pb-2 relative '>
       <div className="flex gap-5 items-center justify-center mb-10 ">
                    <Image src='/logo.png' alt="logo" width={40} height={40} />
                    <h1 className="font-semibold text-xl">Essentia</h1>
                   </div>

        <div className='grid gap-5'>
            <button  className='active-btn-sidebar'>
            <House /> Home
        </button>
       
        <button className='btn-sidebar'>
            <Plus className='text-primary'/> Create a todo list
        </button>
         <button className='btn-sidebar'>
            <Inbox className='text-primary'/> Inbox
        </button>
         <button className='btn-sidebar' onClick={()=>{redirect('/dashboard/invite')}}>
            <UserRoundPlus className='text-primary' /> Invite a friend
        </button>
        <button className='btn-sidebar' onClick={async()=>{
            const isExist = await checkIfUserExistInDb(user?.id);
            console.log(`User is Exist in Db : ${isExist}`);

        }}  >
            test
        </button>
        </div>
       <DropdownMenu >
        <DropdownMenuTrigger asChild  >
             <div className='flex items-center gap-2 w-fit absolute bottom-3 transform duration-150 hover:scale-95 cursor-pointer '>
            <Avatar>
                <AvatarImage src={user?.imageUrl}/>
            </Avatar>
            <div>
                <h1 className='font-bold'>{user?.fullName || user?.username}</h1>
                <p className='text-sm text-gray-400'>{user?.primaryEmailAddress?.emailAddress || ''}</p>
            </div>
        </div>
        </DropdownMenuTrigger>
         <DropdownMenuContent side='right' className='w-[300px] bg-white border-secondary p-2'>
    <DropdownMenuLabel className='font-semibold text-lg text-primary'>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Billing</DropdownMenuItem>
    <DropdownMenuItem>Team</DropdownMenuItem>
    <DropdownMenuItem onClick={async()=>{
        const res = await fetch('http://localhost:3000/api/manageMetadata',{method:'GET'});
        
        if(res.status === 200){
            signOut({redirectUrl:'/account/sign-in'})
        }else{
            toast.error('Cannot update status metadata')
        }
    }}>
        <LogOut className='text-primary '/>
        LogOut
    </DropdownMenuItem>
  </DropdownMenuContent>
       </DropdownMenu>
        
   </aside>
  )
}

export default DashSideBar