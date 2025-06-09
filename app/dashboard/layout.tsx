'use client'
import DashSideBar from "@/components/DashSideBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

export default function DashboardLayout({ children }: { children: ReactNode }) {
 const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>

       <SidebarProvider defaultOpen>
        <DashSideBar/>
        <main className="w-full min-h-screen">
            {children}
        </main>
       </SidebarProvider>
       <ReactQueryDevtools/>
        </QueryClientProvider>
    )
}