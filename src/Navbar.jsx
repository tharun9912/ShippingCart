import React, { useContext } from 'react'
import { FaShoppingCart } from "react-icons/fa";

const Navbar = ({itemArr}) => {
  return (
    <div className='flex items-center mt-0 p-0 w-full h-20 border-2'>
      {/* Logo */}
      <h1 className='text-green-600 ml-30 text-2xl'>
        Shop It <span className='text-blue-600'>++</span>
      </h1>

      {/* Cart with number on top */}
      <div className='ml-auto mr-40 relative'>
        <FaShoppingCart size={30} color="black" />
        <div className='absolute -top-2 -right-2 bg-yellow-300 text-black rounded-full h-5 w-5 flex items-center justify-center text-xs font-bold'>
          {itemArr.reduce((acc,num)=> acc+num,0)}
        </div>
      </div>
    </div>
  )
}

export default Navbar
