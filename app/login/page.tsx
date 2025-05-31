'use client'
import Image from 'next/image'

import Link from 'next/link'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

import { useSignIn } from '@clerk/nextjs'
const page = () => {
    
     // eslint-disable-next-line react-hooks/rules-of-hooks
     const router = useRouter()
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const {signIn,isLoaded} = useSignIn()
     // eslint-disable-next-line react-hooks/rules-of-hooks
 

  const handleGoogleLogin = async() => {
//  const {error} = await signInWithGoogle();

//   if (error) {
//     toast.error(`Login failed: ${error.message}`);
//   }
if(!isLoaded) return;
await signIn?.authenticateWithRedirect({
  strategy :'oauth_google',
  redirectUrlComplete:'/dashboard',
  redirectUrl : '/dashboard'
  })
  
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
          </div>
  )
}

export default page