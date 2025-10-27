import React, { useEffect, useState } from 'react'
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link, NavLink } from 'react-router-dom';
export default function MainNavbar() {

  const links=[
    {to:'/about',
      name:'About'
    },
    {to:'/portfolio',
      name:'Portfolio'
    },
  ]
  const [isScrolled, setIsScrolled] = useState(false)




  useEffect(() => {
    function handleScroll(){
 if(window.scrollY>0){
   setIsScrolled(true)
   }else{
 setIsScrolled(false)
   }
    }
  
    document.addEventListener('scroll',handleScroll)
  }, [])
  



  return (
    <Navbar  className={`bg-main z-50 fixed w-full top-0 py-5 ${isScrolled?'py-2':'py-5'} transition-all duration-300 `}>
      <NavbarBrand as={Link} to={'/'}>
        <span className="self-center text-2xl uppercase whitespace-nowrap   font-bold dark:text-white py-2">Start framework</span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse className='*:items-center'>

      {links.map((linkaya,index)=>{
      return <NavbarLink key={index} as={NavLink} to={linkaya.to} className='text-white font-bold uppercase text-lg md:hover:text-gray-300 '>
          {linkaya.name}
        </NavbarLink>
      })}

        
        
     
      
      </NavbarCollapse>
    </Navbar>
  )
}
