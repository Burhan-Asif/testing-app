import React from 'react'
import './Navbar.css'
import logo from '../../assets/photos/logo.jpg';
import { Link } from 'react-router-dom';
 const  Navbar = ()=> {
  return (
    <>
       
<div className='container'>
       <img className='logo' src={logo} alt="" />  
   <h2 className='Matias'><b>Matias</b></h2>
    <ul className='ul'>
        <li className='b'><Link to='/'>Home</Link></li>
        <li className='li'><Link to='/about'>About</Link></li>
        <li className='li'><Link to='/works'>Works</Link></li>
        <li className='li'><Link to='/services'>Services</Link></li>
        <li className='li'><Link to='/testimonial'>Testimonial</Link></li>
        <li className='li'><Link to='/blog'>Blog</Link></li>
        <li className='li'><Link to='/contact'>Contact</Link></li>
    </ul>
    <button className='button'>Let's Talk </button>
    </div>


    </>
  )
}
export default Navbar