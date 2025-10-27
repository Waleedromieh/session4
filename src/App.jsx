import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import MainLayout from './Layouts/MainLayout'
import Portfolio from './Pages/Portfolio'

function App() {

  let routes=createBrowserRouter([
    {path:'/',element:<MainLayout/>,children:[
      {path:'/',element:<Home/>},
      {path:'/about',element:<About/>},
      {path:'/portfolio',element:<Portfolio/>},
    ]}
  ])



  return (
    <>

    <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
