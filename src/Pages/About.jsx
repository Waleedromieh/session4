import React from 'react'
import Title from '../Components/Title/Title'

export default function About() {
  return (<>
    <section className='bg-secondary h-screen flex justify-between items-center'>
    <div className='container'>
    <Title title={'about component'} lineClass={'white'}/>
    <div className='grid md:grid-cols-2 text-white'>
    <p className='p-2'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
    <p className='p-2'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
    </div>

    </div>
    </section>
  
  
  </>
  )
}
