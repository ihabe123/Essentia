'use client';
import { Button } from '@/components/ui/button'
import { SignIn, useSignIn, useSignUp } from '@clerk/nextjs'
import React from 'react'

const page = () => {
  const {signUp} = useSignUp()
  const {signIn} = useSignIn()
  const handleSignUp = async()=>{
    await signUp?.authenticateWithRedirect({
      strategy:'oauth_google',
      redirectUrl:'/callback',
      redirectUrlComplete:'/callback'
    })
  }
  const handleSignIn = async()=>{
    await signIn?.authenticateWithRedirect({
      strategy:'oauth_google',
      redirectUrl:'/callback',
      redirectUrlComplete:'/callback'
    })
  }
  return (
   <main className='login-background flex items-center justify-center'>
   <Button onClick={handleSignUp}>sign up </Button>
   <Button onClick={handleSignIn}>sign in </Button>
     <SignIn fallbackRedirectUrl='/callback' withSignUp signUpUrl='/account/sign-up' />
   </main>
    
  )
}

export default page