import React, { useState } from 'react'
import img1 from '../../assets/port1.png'
import { FaPlus } from 'react-icons/fa'
import Modal from '../Modal/Modal'
export default function CardComponent({img}) {
 
    const [open, setOpen] = useState(false)


    const toggle=()=>{
        setOpen(!open)
    }

  return (<>
  <figure className='relative rounded' onClick={toggle}>
        <img src={img} alt="portfolio img" className='w-full rounded' />
        <figcaption className='bg-secondary absolute top-0 left-0 w-full h-full flex justify-center items-center text-white rounded opacity-0 hover:opacity-85 transition-all duration-300'>
          <FaPlus size={70} />
        </figcaption>
      </figure>
  
  {open&&<Modal img={img} setopen={setOpen}/>}
  </>
  )
}
