'use client';

import { z } from "zod"

export const EmailSignInSchema = z.object({
    email : z.string().email({message : 'Invalid Email Format'}),
    password : z.string().min(5,'Short Password')
})

export const EmailSignUpSchema = z.object({
    username : z.string().min(2,'Short username'),
    email : z.string().email({message:'Invalid Email Format'}),
    password:z.string().min(6,'Short Password')
                        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")  
                        .regex(/[a-z]/, "Password must contain at least one lowercase letter")   
                        .regex(/[0-9]/, "Password must contain at least one number")             
                        .regex(/[\W_]/, "Password must contain at least one special character"),
    verPassword: z.string().min(6,'Short Password')

}).refine((data)=> data.password === data.verPassword , {
    message : 'Password not match the original',
    path : ['verPassword']
})
  