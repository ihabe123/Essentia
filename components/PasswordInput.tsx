'use client'
import React, { useState } from 'react'
import { Input } from './ui/input'
import { Eye, EyeClosed } from 'lucide-react'
import { Button } from './ui/button'
import { ControllerRenderProps } from 'react-hook-form'

const PasswordInput = (field:ControllerRenderProps) => {
    const [isVisible,setIsVisible] = useState(true)
  return (
   <div className='relative'>
    <Input type={isVisible ? 'password' : 'text'} {...field}/>
    <Button size='icon' 
        variant='ghost' 
        type='button'
        className='text-slate-600
                    absolute
                    size-6 top-2 
                    right-4'
        onClick={()=>setIsVisible((prev)=>!prev)}
     
     >
        {isVisible ? <EyeClosed/> : <Eye/>}
        
    </Button>
   </div>
  )
}

export default PasswordInput