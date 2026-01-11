import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import {Routes,Route} from 'react-router-dom'
import About from './Components/About'
import Contact from './Components/Contact'
import Services from './Components/Services'
import Homee from './Components/Homee'
import User from './Components/User'
import Userdetail from './Components/Userdetail'
import Employee from './Components/Employee'
import GetEmployee from './Components/GetEmployee'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Homee/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Services/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/user' element={<User/>}/>
      <Route path='/userdet/:id' element= {<Userdetail/>}/>
      <Route path='/emp' element={<Employee/>}/>
      <Route path='/emp/:id' element={<Employee/>}/>
      <Route path='/getemp' element={<GetEmployee/>}/>
    </Routes>
    {/* <Navbar/> */}
    </>
  )
}

export default App
