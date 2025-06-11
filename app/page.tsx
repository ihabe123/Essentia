import HomeNavbar from '@/components/HomeNavbar'
import React from 'react'

const page = () => {
  return (
   <section>
    <HomeNavbar/>
  <main className='w-screen  flex py-30 px-24 items-center'>
   <div className='w-1/2' >
     <h1 className='text-7xl  font-bold text-primary'>
        Shop smarter
        <br/>
        Live better
    </h1>
    <p className='text-md  font-semibold w-full'>Organize, track, and complete your grocery  runs faster with Essentia and AI models</p>
   </div>


  </main>
   </section>
  )
}

export default page