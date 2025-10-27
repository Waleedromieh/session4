import React from 'react'

export default function Modal({img,setopen}) {

    
    const close=()=>{
            setopen(false)
    }


  return (<>
  
  <div className='fixed w-full h-full bg-blue-300/75 top-0 z-[100] left-0 bottom-0 right-0 flex justify-center items-center' onClick={close}>
    <div className='flex justify-center items-center'>
      <img src={img} alt="modal image" onClick={(e)=>e.stopPropagation()} />
    </div>
    </div>
  </>
    
  )
}
