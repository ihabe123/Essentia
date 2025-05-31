import DashSideBar from "@/components/DashSideBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { ReactNode } from "react";


export default async function DashboardLayout({ children }: { children: ReactNode }) {
 
    return (
       <SidebarProvider defaultOpen>
        <DashSideBar/>
        <main className="w-full min-h-screen">
            {children}
        </main>
       </SidebarProvider>
    )
}