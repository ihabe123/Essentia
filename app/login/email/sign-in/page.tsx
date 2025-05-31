'use client';
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import {
  Form,
  FormControl,
  
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { signInWithEmail } from "@/app/supabase/auth/auth";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { EmailLoginSchema } from "@/app/schemas/Email_Login";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";






const page = () => {
             // eslint-disable-next-line react-hooks/rules-of-hooks
        const [loadingEmail,setLoadingEmail] = useState<boolean>(false)
         // eslint-disable-next-line react-hooks/rules-of-hooks
         const EmailForm = useForm<z.infer<typeof EmailLoginSchema>>({
           resolver : zodResolver(EmailSchema),
            defaultValues :{
              email : '',
              password : ''
            }
              })

    const handleEmailLogin = async (data : z.infer<typeof EmailLoginSchema> ) => {
    try{
    const loginResponse = await signInWithEmail(data);
      if(loginResponse.error) {
      toast.error(`Login attempt failed : ${loginResponse.error.message}`)
      }
    
    }catch(e){
      toast.error(`Internal error : ${e}`)

    }finally {
      setLoadingEmail(false)
}}
  return (
   <div>
       <div className="relative">
         <Link href='/login' className="hover:underline decoration-secondary">
         <p className=" top-0 left-0 flex items-center w-fit cursor-pointer text-primary">
            <ArrowLeft/> Return
            </p>
         </Link>
   
        <main className=" ">
          <Form {...EmailForm}>
         <form onSubmit={EmailForm.handleSubmit(handleEmailLogin)} className=" my-4 space-y-5">
           <FormField
             control={EmailForm.control}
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
             control={EmailForm.control}
             name="password"
             render={({ field }) => (
               <FormItem>
                 <FormLabel>Password</FormLabel>
                 <FormControl>
                   <Input placeholder="**********" {...field} type='password' />
                 </FormControl>
                 <FormMessage className="text-left" />
               </FormItem>
             )}
           />
           <Button type="submit" size='lg' className="w-1/2" onClick={()=>handleEmailLogin} loading={loadingEmail}>Submit Here</Button>
           
         </form>
       </Form>
          <div className="flex justify-between text-sm text-secondary">
           <p className="">Forgot Your Password ?</p>
           <p>Don&apos;t have an account ?</p>
          </div>
        </main>
   
         </div>
       </div>
  )
}

export default page