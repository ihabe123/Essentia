import Image from 'next/image'
import React, { ReactNode } from 'react'

interface props {
  image : string ,
  name : string ,
  text : string ,
  btnAction : ReactNode
}
const UserTodo = ({image,name,text,btnAction}:props) => {
  return (
    <div className='p-3 border border-slate-300 flex justify-between items-center rounded-lg w-full' >
       
         <div className='flex w-fit gap-2 items-center'>
            <Image src={image} width={40} height={40} alt='user' className='rounded-full' />

            <div>
                <h1 className='font-semibold'>{name}</h1>
                <p className='text-sm text-slate-400'>{text}</p>
            </div>
        </div>
       {btnAction}
       
    </div>
  )
}

export default UserTodo