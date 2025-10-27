import React from 'react'
import { Outlet } from 'react-router-dom'
import MainNavbar from '../Components/Navbar/MainNavbar'
import MainFooter from '../Components/Footer/MainFooter'


export default function MainLayout() {
  return (<>
   <MainNavbar/>
    <Outlet/>
   <MainFooter/>
  
  
  </>
  )
}
