import { ReactNode } from "react"
import Image from "next/image"

export default function LoginLayout({ children }: { children: ReactNode }){
 return (
    <section className="login-background flex justify-center items-center">
         <main className="p-10 rounded-2xl bg-white grid gap-5">
                     <div className="flex gap-5 items-center justify-center ">
                                    <Image src='/logo.png' alt="logo" width={40} height={58} />
                                    <h1 className="font-semibold text-2xl">Essentia</h1>
                     </div>
                     <div className="text-center space-y-4">
                        <h1 className="font-bold text-2xl">Your essentials are just one click away</h1>
                        <p className="text-base font-semibold">Log in to access your essentials — simple, organized, and ready for you.</p>
                     </div>
                        {children}
                     </main>
    </section>
 )
}