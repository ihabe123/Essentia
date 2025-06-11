'use client'

import { EmailSignInSchema, EmailSignUpSchema } from "@/app/schemas/Email_Login"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from '@hookform/resolvers/zod';
import { Form ,FormControl,FormItem,FormField,FormLabel,FormMessage} from "../ui/form";
import { Input } from "../ui/input";
import PasswordInput from "../PasswordInput";
import { Button } from "../ui/button";
import { useSignIn } from "@clerk/nextjs";
import { toast } from "sonner";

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
        }
      }catch(e:any){
        toast.error(`Login failed : ${e.message}`)
      }
      
    }
    const handleEmailSignUp = async(values:z.infer<typeof EmailSignUpSchema>)=>{


    }
    if(type ==='sign-in'){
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
    }else{
      <Form {...emailSignUpForm}>
        <form className="" onSubmit={emailSignUpForm.handleSubmit(handleEmailSignUp)}>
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
        </form>

      </Form>

    }
 
}

export default EmailForm