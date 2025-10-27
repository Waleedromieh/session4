import React from 'react'
import avatar from '../assets/avatar.svg'
import { FaStar } from 'react-icons/fa'
import Title from '../Components/Title/Title'
export default function Home() {
  return (<>
    <section className='h-screen bg-secondary flex justify-center items-center text-white'>
      <div className='flex flex-col justify-center items-center'>
<img src={avatar} alt="" className='w-64'/>



    <Title title={'Route Academy'} lineClass={'white'}/>
    



    <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </section>
  </>
  )
}
