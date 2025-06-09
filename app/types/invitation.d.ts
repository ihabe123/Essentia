

declare interface InvitationTable {
    id:string
    senderId:string,
    receiverId:string,
    created_at:string,
    status : 'pending' | 'success' | 'cancelled'

}