'use client'

import { EmailSignInSchema, EmailSignUpSchema } from "@/app/schemas/Email_Login"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from '@hookform/resolvers/zod';
import { Form ,FormControl,FormItem,FormField,FormLabel,FormMessage} from "../ui/form";
import { Input } from "../ui/input";
import PasswordInput from "../PasswordInput";
import { Button } from "../ui/button";
import { useSignIn, useSignUp } from "@clerk/nextjs";
import { toast } from "sonner";
import { useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "../ui/input-otp";
import { useRouter } from "next/navigation";


const EmailForm = ({type}:{type:'sign-in'|'sign-up'}) => {


//sign-up action

  const emailSignUpForm = useForm<z.infer<typeof EmailSignUpSchema>>({
    resolver:zodResolver(EmailSignUpSchema),
    defaultValues:{
      username:'',
      email:'',
      password:'',
      verPassword:''
    }
  })




//sign-in action
  const {signIn,setActive,isLoaded} = useSignIn()
  const {signUp} = useSignUp()
  const [code,setCode] = useState('')
  const [isReadyForVer,setIsReadyForVer] = useState(false)
  const router = useRouter()
    const emailLoginForm = useForm<z.infer<typeof EmailSignInSchema>>({
        resolver:zodResolver(EmailSignInSchema),
        defaultValues:{
            email:'',
            password:''
        }
    })

    const handleEmailSignIn = async(values:z.infer<typeof EmailSignInSchema>) =>{
      if(!isLoaded) return;

        console.log(values)
      try{
         const result = await signIn?.create({
          identifier:values.email,
          password:values.password
        })
        
        if(result?.status ==='complete'){
          setActive({session:result.createdSessionId})
          router.push('/dashboard')
        }
      }catch(e: unknown){
        if (e && typeof e === "object" && "message" in e) {
          toast.error(`Login failed : ${(e as { message: string }).message}`)
        } else {
          toast.error("Login failed: Unknown error")
        }
      }
      
    }
    const handleEmailSignUp = async(values:z.infer<typeof EmailSignUpSchema>)=>{
      if(!isLoaded) return;
        console.log(values)
        const result = await signUp?.create({
          username:values.username,
          emailAddress:values.email,
          password:values.password
        })
        if(result?.status !=='complete'){
       await signUp?.prepareEmailAddressVerification({strategy:'email_code'});
       
        setIsReadyForVer(true);
      
       
          
        }
        

    }
    if(type ==='sign-in' && !isReadyForVer){
         return (
    <Form {...emailLoginForm}>
        <form className="grid gap-6 mt-4" onSubmit={emailLoginForm.handleSubmit(handleEmailSignIn)}>
            <FormField
                control={emailLoginForm.control}
                name="email"
                render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email address</FormLabel>
                        <FormControl>
                          <Input placeholder="John@gmail.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                                       )}
             />
            <FormField
                control={emailLoginForm.control}
                name="password"
                render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <PasswordInput {...field}/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                                       )}
             />
             <Button type="submit">Submit here</Button>

        </form>
    </Form>
                )
    }if(type === 'sign-up' && !isReadyForVer){
    return(
        <Form {...emailSignUpForm}>
        <form className="grid gap-5" onSubmit={emailSignUpForm.handleSubmit(handleEmailSignUp)}>
         <FormField
                control={emailSignUpForm.control}
                name="username"
                render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                                       )}
             />
         <FormField
                control={emailSignUpForm.control}
                name="email"
                render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email adress</FormLabel>
                        <FormControl>
                          <Input placeholder="John@gmail.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                                       )}
             />
         <FormField
                control={emailSignUpForm.control}
                name="password"
                render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <PasswordInput {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                                       )}
             />
        
         <FormField
                control={emailSignUpForm.control}
                name="verPassword"
                render={({ field }) => (
                      <FormItem>
                        <FormLabel>Verify your password</FormLabel>
                        <FormControl>
                          <PasswordInput {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                                       )}
             />
             <div id="clerk-captcha"></div>
             <Button type="submit">Submit here</Button>
        
        </form>

      </Form>
    )

    }
    if(isReadyForVer){
      return (
        <div className=" w-full grid gap-5 ">
          <h1 className="text-primary font-semibold text-center">A verification code was sent to your email , Please check it</h1>
         <div className="w-full flex justify-center">
           <InputOTP maxLength={6} value={code} onChange={(e)=>setCode(e)} onComplete={async()=>{
          if(!isLoaded) return;
          try{
            const res = await signUp?.attemptEmailAddressVerification({code:code});
          if(res?.status === 'complete'){
            setActive({session:res.createdSessionId})
            toast.success('AccountCreated successfully')   
            router.push('/callback')
          }
          }catch(e){
            if (e && typeof e === "object" && "message" in e) {
              toast.error(`Error : ${(e as { message: string }).message}`)
            } else {
              toast.error("An unknown error occurred")
            }
          }
          

        }} disabled={code.length >=6}  >
          <InputOTPGroup>
          <InputOTPSlot index={0} />
           <InputOTPSlot index={1} />
           <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator className="text-primary"/>
          <InputOTPGroup>
          <InputOTPSlot index={3} />
           <InputOTPSlot index={4} />
           <InputOTPSlot index={5} />

          </InputOTPGroup>

        </InputOTP>
         </div>
        
        </div>
      )
    }
 
}

export default EmailForm