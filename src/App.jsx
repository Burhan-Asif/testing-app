import React from 'react'
import './App.css'
import Navbar from './Navbar/Navbar'
import Home from './Home/home'
import About from './About/About'
import Works from './Works/Works'
import Services from './Services/Services'
import Testimonial from './Testimonial/Testimonial'
import Blog from './Blog/Blog'
import Contact from './Contact/Contact'
import { Route, Routes } from 'react-router-dom'



function App() {
 

  return (
    <>
    <img src="back.jpg" alt="" />
  
  
   <Navbar />
 
 {/* 
   <Home />  
   <About />
    <Works /> */}
    {/* <Services /> */}
  {/* <Testimonial /> */}

  {/* <Blog /> */}
 
{/* <Contact /> */}
 
<Routes>
  <Route path='/' element={<Home />}/>
  <Route path='/about' element={<About />}/>
  <Route path='/works' element={<Works />}/>
  <Route path='/services' element={<Services />}/>
  <Route path='/testimonial' element={<Testimonial />}/>
  <Route path='/blog' element={<Blog />}/>
  <Route path='/contact' element={<Contact />}/>
</Routes>


    </>

  )
}

export default App