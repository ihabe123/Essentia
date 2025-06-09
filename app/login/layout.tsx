'use client'
import type { ReactNode } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
export default function LoginLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  
return (
    <section className="login-background flex justify-center items-center ">
      <main className="bg-white  rounded-lg  text-center px-10 py-10 grid gap-5 md:w-[600px] w-full  ">
       <div className="flex gap-5 items-center justify-center ">
        <Image src='/logo.png' alt="logo" width={58} height={58} />
        <h1 className="font-semibold text-2xl">Essentia</h1>
       </div>
       {pathname != '/login/email/sign-up' && <div className=" grid gap-5 ">
         <h1 className="text-2xl font-bold">Your essentials are just one click away</h1>
       <p className="text-base font-medium">Log in to access your essentials — simple, organized, and ready for you.</p>
</div>}
       


     {children}
      </main>

    </section>
)

}