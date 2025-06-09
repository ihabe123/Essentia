import { User } from '@clerk/nextjs/server'
import { Menu } from 'lucide-react'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback } from '../ui/avatar'
import { AvatarImage } from '@radix-ui/react-avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { sendInvitation } from '@/app/actions/invitations.actions'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'


const UserInvite = ({user}:{user:User}) => {
  const {user:sender} = useUser()
  
  const createInvitation = async()=>{
    const {error} = await sendInvitation(String(sender?.id),user.id);
    
    if(error){
      toast.error(`Invitation error : ${error}`);
    }else{
      toast.success('Success : Invitation sent successfully')
    }
  }
  return (
  <div className='px-10 py-4 border  rounded-lg justify-between flex items-center'>
       <div id='avatar' className='flex items-center gap-3'>
         <Avatar>
           {user.hasImage ? <AvatarImage src={user.imageUrl}/> : <AvatarFallback>{user.firstName?.slice(0,2)}</AvatarFallback>}
         </Avatar>
        <div className='size-fit'>
            <h1 className='text-xl font-semibold'>{user.firstName} {user.lastName}</h1>
            <p className='text-sm'>Online</p>
        </div>
       </div>
       <div>
        <h1 className='text-md font-semibold'>Morocco</h1>
       </div>
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Menu/>
          </DropdownMenuTrigger>
        <DropdownMenuContent  className=' bg-white border-secondary p-2 border'>
          
          <DropdownMenuItem onClick={createInvitation}>Send invitation</DropdownMenuItem>
        </DropdownMenuContent>
       </DropdownMenu>
        </div>
  )
}

export default UserInvite