import Image from "next/image"
import { Button } from "./ui/button"
import Link from "next/link"

const HomeNavbar = () => {
  return (
    <header className="w-screen border flex items-center justify-between px-20 py-3">
         <div className="flex gap-5 items-center justify-center ">
                <Image src='/logo.png' alt="logo" width={40} height={58} />
                <h1 className="font-semibold text-2xl">Essentia</h1>
               </div>
               <div className="gap-3 flex items-center">
                <Button size='lg'>Get started</Button>
                <Link href='/account/sign-in'>
                <Button variant='outline'>sign in</Button>
                </Link>
               </div>

    </header>
  )
}

export default HomeNavbar