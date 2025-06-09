'use client'

import { redirect, useRouter } from "next/navigation"
import { useEffect, useState } from "react"



const page = () => {
     // eslint-disable-next-line react-hooks/rules-of-hooks
    const [error,setError] = useState<string>('')
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter()
     // eslint-disable-next-line react-hooks/rules-of-hooks
   useEffect(()=>{
    const fetchApi = async() =>{
         const res = await fetch('http://localhost:3000/api/addUser',{
        method:'GET',
        headers:{
            'origin' :'http://localhost:3000/',
        'api-secret':process.env.API_SECRET_KEY
      }, })
      if(res.redirected){redirect(res.url)}
      const {Error} = await res.json();
      
      if(Error) setError(Error);
      
    }
    fetchApi();
    
   },[router])
    

    // const data = await res.json();
    

  return(
    <main className='flex w-screen h-screen justify-center items-center'>
       
       
            <h1 className='font-bold text-3xl'>{error.length === 0 ? 'Please wait...' :error}</h1>
       

    </main>
  )
}

export default page