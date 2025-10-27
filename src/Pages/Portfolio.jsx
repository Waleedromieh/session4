import React from 'react'
import Title from '../Components/Title/Title'
import img1 from '../assets/port1.png'
import img2 from '../assets/port2.png'
import img3 from '../assets/port3.png'
import { FaPlus } from 'react-icons/fa'
import { useState } from 'react'
import CardComponent from '../Components/CardComponent/CardComponent'
export default function Portfolio() {


  const imgs=[
    {img:img1},
    {img:img2},
    {img:img3},
    {img:img1},
    {img:img2},
    {img:img3},
  ]



  //   const [open, setOpen] = useState(false)

  // const toggle=()=>{
  //   setOpen(!open)
  // }

  return ( <>
  <div className='h-screen w-full flex justify-center items-center flex-col'>
    <div className=''>
  <Title title={'portfolio component'} lineClass={'main'}/>
    </div>
    <div className='container grid lg:grid-cols-3  md:grid-cols-2 sm:grid-cols-1  gap-5'>


        {imgs.map((item,index)=>{
          return <CardComponent key={index} img={item.img}/>
        })}
     
      



      

    </div>
  
  
  </div>

  
 </>
  )
}
