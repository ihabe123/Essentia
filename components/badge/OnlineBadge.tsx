
const OnlineBadge = ({status}:{status:'online'|'offline'}) => {
     
  return (
    <div className={`px-3 py-2 w-fit rounded-full text-sm  items-center h-fit gap-1 flex font-semibold ${status ==='online'? 'bg-success text-success ' :'bg-neutral text-neutral'}`}>
        <span className={`w-2.5 h-2.5 rounded-full ${status === 'online' ? 'bg-green-700' : 'bg-neutral-700'}`}/>
        {status}
        </div>
  )
}

export default OnlineBadge