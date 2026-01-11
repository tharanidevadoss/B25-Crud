import React from 'react'
import { useNavigate } from 'react-router-dom'

const Homee = () => {
    const nav=useNavigate();
    function handleClick(){
        nav('/contact')
    }
  return (
    <div>
      <h1>Home</h1>
      <button type='button' onClick={handleClick} className='bg-blue-500 text-white'>Go to Contact</button>
    </div>
  )
}

export default Homee
