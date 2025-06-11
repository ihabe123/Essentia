import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 env :{
  SUPABASE_URL : process.env.SUPABASE_URL ,
  SUPABASE_KEY : process.env.SUPABASE_KEY,
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY : process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  CLERK_SECRET_KEY:process.env.CLERK_SECRET_KEY,
  API_SECRET_KEY:process.env.API_SECRET_KEY,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL
 },
 images:{
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
        pathname: '/**', 
      },
    ],
 }
};

export default nextConfig;
