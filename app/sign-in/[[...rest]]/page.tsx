import { SignIn } from '@clerk/nextjs'
import React from 'react'

const page = () => {
  return (
   <main className='login-background flex items-center justify-center'>

     <SignIn fallbackRedirectUrl='/callback'  />
   </main>
    
  )
}

export default page