'use client';

import { EmailSignUpSchema } from "@/app/schemas/Email_Login";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PasswordInput from "@/components/PasswordInput";
import { useSignUp } from "@clerk/nextjs";
import { toast } from "sonner";
import { useState } from "react";
;
import { useRouter } from "next/navigation";

const page = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const {signUp,isLoaded,setActive} = useSignUp()
  const router  = useRouter()
  const [code, setCode] = useState('')
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const signUpForm = useForm<z.infer<typeof EmailSignUpSchema>>({
    resolver:zodResolver(EmailSignUpSchema),
    defaultValues : {
                      username:'' ,
                      email : '' ,
                      password : '' ,
                      verPassword : ''
                     }


  })

  const [isVerifying,setIsVerifying] = useState<boolean>(false)
  const handleEmailSignUp = async(data:z.infer<typeof EmailSignUpSchema>) =>{
      if(!isLoaded) return;
   try {
    await signUp.create({
        emailAddress:data.email,
        password:data.password,
        unsafeMetadata:{
          username : data.username
        }
      })
    await signUp.prepareEmailAddressVerification({
      strategy:'email_code'
    })
    setIsVerifying(true)
   }catch(e:any){
    toast.error(e.errors[0])
   }
      


  }
  const handleVerification = async() =>{
    const completeSignUp = await signUp?.attemptEmailAddressVerification({code})
    if(completeSignUp?.status === 'complete' && setActive){
      await setActive({session:completeSignUp.createdSessionId})
      router.push('/dashboard')
    
    }

  }
  return (
     <div className="h-fit">
           <div className="relative">
             <Link href='/login/' className="hover:underline decoration-secondary">
             <p className=" top-0 left-0 flex items-center w-fit cursor-pointer text-primary">
                <ArrowLeft/> Return
                </p>
             </Link>
       
            <main className=" ">
              <Form {...signUpForm}>
             <form onSubmit={signUpForm.handleSubmit(handleEmailSignUp)} className=" my-3 space-y-3">
              <FormField
                 control={signUpForm.control}
                 name="username"
                 render={({ field }) => (
                   <FormItem>
                     <FormLabel>Username</FormLabel>
                     <FormControl>
                       <Input placeholder="JohnSmith" {...field} />
                     </FormControl>
                     <FormMessage  className="text-left"/>
                   </FormItem>
                 )}
               />
               <FormField
                 control={signUpForm.control}
                 name="email"
                 render={({ field }) => (
                   <FormItem>
                     <FormLabel>Email Address</FormLabel>
                     <FormControl>
                       <Input placeholder="JohnSmith@gmail.com" {...field} />
                     </FormControl>
                     <FormMessage  className="text-left"/>
                   </FormItem>
                 )}
               />
               <FormField
                 control={signUpForm.control}
                 name="password"
                 render={({ field }) => (
                   <FormItem>
                     <FormLabel>Password</FormLabel>
                     <FormControl>
                       <PasswordInput {...field}/>
                     </FormControl>
                     <FormMessage className="text-left" />
                   </FormItem>
                 )}
               />
               <FormField
                 control={signUpForm.control}
                 name="verPassword"
                 render={({ field }) => (
                   <FormItem>
                     <FormLabel>Verify your password</FormLabel>
                     <FormControl>
                       <PasswordInput {...field}/>
                     </FormControl>
                     <FormMessage className="text-left" />
                   </FormItem>
                 )}
               />
               <div id="clerk-captcha" />
               
               <Button type="submit" size='lg' className="w-1/2"  >Submit Here</Button>
              

               
             </form>
           </Form>
         
      
               <p className="text-sm text-secondary text-right">Already have an account ?</p>
            
            </main>
       
             </div>
           </div>
  )
}

export default page