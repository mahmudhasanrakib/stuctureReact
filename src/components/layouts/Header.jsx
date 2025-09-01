import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
   <>
   <div className="bg-amber-400 py-2.5">
    <ul className='flex gap-x-5'>
       <Link to={'/'}>
       <li>Home</li>
       </Link>
       <Link to={'/about'}>
       <li>about </li>
       </Link>
        
        <li>service</li>
    </ul>
   </div>
   
   
   </>
  )
}

export default Header