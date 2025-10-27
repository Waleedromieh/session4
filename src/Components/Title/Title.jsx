import React from 'react'
import { FaStar } from 'react-icons/fa'

export default function Title({title,lineClass}) {




  return (<>

  <h1 className={`text-4xl font-bold uppercase text-center text-${lineClass}`}>{title}</h1>
    <div className='flex justify-center items-center gap-4 mt-3'>
      <div className={`h-1 w-20 bg-${lineClass}`}></div>
    <FaStar size={20} color={lineClass}/>
       <div className={`h-1 w-20 bg-${lineClass}`}></div>
    </div>
  
  </>
  )
}
