import React from 'react'
import { Skeleton } from '../ui/skeleton'


const UserInviteSkel = () => {
  return (
    <div className='px-10 py-4 border  rounded-lg justify-between flex items-center'>
       <div id='avatar' className='flex items-center gap-3'>
         <Skeleton className='w-10 h-10 '/>
        <div className='size-fit gap-1'>
            <Skeleton className='w-30 h-7 '/>
            <Skeleton className='w-10 h-5 '/>
        </div>
       </div>
       <div>
       <Skeleton className='w-40 h-9 '/>
       </div>
       <Skeleton className='w-7 h-7 '/>
        </div>
  )
}

export default UserInviteSkel