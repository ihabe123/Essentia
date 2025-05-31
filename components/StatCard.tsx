import React from 'react'
interface cardProps {
    type :'incomplete' | 'complete',
    statNumber : number,


}
const StatCard = ({statNumber,type}:cardProps) => {
  return (
    <div className={`w-[500px] px-7 py-4 rounded-lg flex items-end gap-5 ${type === 'incomplete' ? 'text-white bg-primary' : 'text-primary bg-white border border-secondary'}`}>
        <h1 className='text-7xl font-bold'>{statNumber}</h1>
        <p className='font-semibold text-2xl'>Incomplete Lists</p>
    </div>
  )
}

export default StatCard