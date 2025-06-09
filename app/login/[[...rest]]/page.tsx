'use client'
import Image from 'next/image'

import Link from 'next/link'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

import { SignIn, useSignIn, useUser } from '@clerk/nextjs'
import { use } from 'react'
const page = () => {
    
     // eslint-disable-next-line react-hooks/rules-of-hooks
     const router = useRouter()
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const {signIn,isLoaded,setActive} = useSignIn()
   
     // eslint-disable-next-line react-hooks/rules-of-hooks
 

  const handleGoogleLogin = async() => {
  const originUrl = window.location.origin;
if(!isLoaded) return;

try{
  await signIn?.authenticateWithRedirect({
  strategy: 'oauth_google',
  redirectUrl: `${originUrl}/callback`,  
  redirectUrlComplete: `${originUrl}/callback`,
})
}catch(e){
  console.log(`Login attempt failed : ${e}`)
}



}
  


  

  return (
    <div>
            <button className="btn-login" onClick={handleGoogleLogin}>
            <Image src='/icons/google.svg' alt="google" width={28} height={28} />
            <p className="font-medium">Sign In With Google</p>
    
           </button>
           <Link href='/login/email/sign-in'>
           <button className="btn-login">
            <Image src='/icons/email.png' alt="email" width={28} height={28}  />
            <p className="font-medium">Sign In With Email</p>
           </button>
           </Link>
            {/* <SignIn path="/sign-in" routing="path" /> */}
          </div>
  )
}

export default page