'use client';
import { SignIn } from '@clerk/nextjs'


const page = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
        <SignIn fallbackRedirectUrl='/dashboard' />
    </div>
  )
}

export default page