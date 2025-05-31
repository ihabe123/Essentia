'use client'
// import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from './ui/sidebar'
import Image from 'next/image'
import { House, Inbox, LogOut, Plus, UserRoundPlus } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent,DropdownMenuItem,DropdownMenuLabel,DropdownMenuSeparator,DropdownMenuTrigger } from './ui/dropdown-menu'
import { useClerk } from '@clerk/nextjs'

// import { Button } from './ui/button'
const DashSideBar = () => {
  const {signOut} = useClerk()
  return (
   <aside className='border-r border-slate-300 shadow w-[280px] pt-5 px-5 pb-2 relative '>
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
         <button className='btn-sidebar'>
            <UserRoundPlus className='text-primary'/> Invite a friend
        </button>
        </div>
       <DropdownMenu >
        <DropdownMenuTrigger asChild className=''  >
             <div className='flex items-center gap-2 w-fit absolute bottom-3 transform duration-150 hover:scale-95 cursor-pointer '>
            <div className='w-8 h-8 bg-primary rounded-full'/>
            <div>
                <h1 className='font-bold'>IHABE BAISSA</h1>
                <p className='text-sm text-gray-400'>ihabe.baissa@gmail.com</p>
            </div>
        </div>
        </DropdownMenuTrigger>
         <DropdownMenuContent side='right' className='w-[300px] bg-white border-secondary p-2'>
    <DropdownMenuLabel className='font-semibold text-lg text-primary'>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Billing</DropdownMenuItem>
    <DropdownMenuItem>Team</DropdownMenuItem>
    <DropdownMenuItem onClick={()=>signOut({redirectUrl:'/login'})}>
        <LogOut className='text-primary '/>
        LogOut
    </DropdownMenuItem>
  </DropdownMenuContent>
       </DropdownMenu>
        
   </aside>
  )
}

export default DashSideBar