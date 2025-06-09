'use client';
import StatCard from '@/components/StatCard'
import { Button } from '@/components/ui/button'
import UserTodo from '@/components/User/UserTodo'
import { useUser } from '@clerk/nextjs'
import { useQuery } from '@tanstack/react-query';
import {  Plus } from 'lucide-react'

import { getInvitations } from '../actions/invitations.actions';
import OnlineBadge from '@/components/badge/OnlineBadge';


const page = () => {
   
   // eslint-disable-next-line react-hooks/rules-of-hooks
   const {user} = useUser()
   // eslint-disable-next-line react-hooks/rules-of-hooks
   const invitations = useQuery({
      queryKey:['invitations'],
      queryFn:()=>getInvitations(user?.id),
      enabled: !!user?.id,
      // refetchOnWindowFocus:false
   })
 
   
   
  
  return (
    <section className='py-5 px-10  w-full h-full border space-y-5'>
       <div className='justify-between flex w-full  '>
         <h1 className='text-2xl font-bold'>Welcome <span className='text-primary'>{user?.firstName}</span></h1>
       <Button className='rounded-md'><Plus/> Create</Button>
       </div>
      
       <div className='w-full justify-evenly flex gap-10 mx-auto '>
      <StatCard type='incomplete' statNumber={16}/>
      <StatCard type='complete' statNumber={30}/>
       </div>
       <main className=' w-full grid grid-cols-2 gap-10 '>
        <section className='grid gap-4 px-4'>
          <h1 className='text-primary text-2xl font-bold'>Todo List</h1>
       <div className='  grid gap-3'>
       <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='Friend | today , 05 PM'
          btnAction={<Button size='sm' className='bg-secondary'>see more</Button>}
       />
        <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='Friend | today , 05 PM'
          btnAction={<Button size='sm' className='bg-secondary'>see more</Button>}
       />
        <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='Friend | today , 05 PM'
          btnAction={<Button size='sm' className='bg-secondary'>see more</Button>}
       />
       </div>
       <h1 className='text-primary text-2xl font-bold'>Invitations status</h1>
        <div className=' grid gap-3'>
         {invitations.isFetching ? <h1>pending...</h1>
         : 
         invitations.data?.map((inv,index)=>(
            <UserTodo
            key={index}
          image={inv.imageUrl}
          name={inv.fullName ?? ''}
          text={inv.status}
          btnAction={<OnlineBadge status={inv.online ===true ? 'online' : 'offline'}/>}

       />

         ))
         
         }
       
       
       
       </div>
        </section>
        <div className='gap-4'>
          <h1 className='text-primary text-2xl font-bold mb-4'>Trusted People</h1>
          <div className='grid gap-4'>
            
            <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='My friend'
          btnAction={<Button size='sm' className='bg-secondary px-4'>Inbox</Button>}
       />
       <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='My friend'
          btnAction={<Button size='sm' className='bg-secondary px-4'>Inbox</Button>}
       />
       <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='My friend'
          btnAction={<Button size='sm' className='bg-secondary px-4'>Inbox</Button>}
       />
       <UserTodo
          image='/user.jfif'
          name='John Smith'
          text='My friend'
          btnAction={<Button size='sm' className='bg-secondary px-4'>Inbox</Button>}
       />
          </div>
          
          
        </div>
       </main>
    </section>
  )
}

export default page