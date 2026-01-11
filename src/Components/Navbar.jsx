import React,{useState} from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
    const [open,setOpen]=useState(false);
  return (
    // <h1 className='bg-blue-900 text-white text-center'>Hi</h1>
 <nav className='bg-blue-600 px-6 py-4'>
  <div className='flex justify-between items-center'>
<h1 className='text-grey text-xl font-bold'>CRM</h1>
{/* Only in desktop view should hide on mobile view */}
<ul className='hidden md:flex space-x-6 text-white'>
    <li className='hover:text-yellow-600'><Link to="/">Home</Link></li>
    <li className='hover:text-yellow-600'><Link to="/about">About</Link></li>
    <li className='hover:text-yellow-600'><Link to="/getemp">Employee</Link></li>
    <li className='hover:text-yellow-600'><Link to="/contact">Contact</Link></li>
</ul>
{/* Only in mobile view  */}
<button className='md:hidden text-grey' onClick={()=>setOpen(true)}>&#9776;</button>
{open && (
<ul className='md:hidden mt-4 space-y-4 text-grey'>
    <li>Home</li>
    <li>About</li>
    <li>Services</li>
    <li>Contact</li>
</ul>
)}
  </div>
 </nav>
 
  )
}

export default Navbar
