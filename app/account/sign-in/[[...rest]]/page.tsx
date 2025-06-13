'use client';
import EmailForm from "@/components/forms/EmailForm";
import { useSignUp } from "@clerk/nextjs";
import Image from "next/image"
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter();
// eslint-disable-next-line react-hooks/rules-of-hooks
const pathname = usePathname();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {signUp,isLoaded} = useSignUp()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const searchParams = useSearchParams()
  const handleGoogleSignIn = async() =>{
    if(!isLoaded) return;
    await signUp.authenticateWithRedirect({
        strategy:'oauth_google',
        redirectUrl:'/callback',
        redirectUrlComplete:'/callback'
    })
  }
  const setQueryParam = (key: string, value: string) => {
  const params = new URLSearchParams(searchParams.toString());
  params.set(key, value);

  // Update the URL with new query param without reload
  router.push(`${pathname}?${params.toString()}`);
};
const isEmailProvider:boolean = searchParams.get('provider') === 'email';
if(isEmailProvider){
  return (
      <EmailForm type='sign-in'/>
  )
}else{
            return(
                <div className="w-full h-fit">
                <button className="btn-login font-semibold" onClick={handleGoogleSignIn}>
                <Image src='/icons/google.svg' alt="google" width={30} height={30}/>
                sign in with Google
             </button>
             <button className="btn-login font-semibold" onClick={()=>{
                setQueryParam('provider', 'email')
             }}>
                <Image src='/icons/email.png' alt="google" width={30} height={30}/>
                sign in with email
             </button>
             <div id="clerk-captcha"></div>
             </div>
            )

}
  
}
export default page