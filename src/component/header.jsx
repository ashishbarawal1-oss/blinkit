import React, { useState } from 'react' 
import { FaCaretDown } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineShoppingCart } from "react-icons/hi";

export default function Header() {
  // Search bar ki typing handle karne ke liye state
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    console.log("Searching for:", e.target.value); 
  };

  return (
    <header className='w-full shadow-sm bg-white sticky top-0 z-50'>
      <div className="max-w-[1280px] mx-auto flex items-center justify-between flex-wrap md:flex-nowrap border-b border-gray-100 px-4 md:px-6 py-3 md:py-0 md:h-20 gap-x-2">
        
        {/* 1. Left Side: Logo + Address Container */}
        <div className="flex items-center space-x-2 md:space-x-0 min-w-0 flex-1 md:flex-none">
          {/* Logo */}
          <div className='text-2xl md:text-4xl font-black text-yellow-500 pr-2 md:pr-10 md:border-r border-gray-300 select-none tracking-tight shrink-0'>
            blink<span className='text-green-600'>it</span>
          </div>

          {/* Address */}
          <div className='px-1 md:px-8 min-w-0'>
            <span className='font-black text-[11px] md:text-lg block text-gray-900 leading-tight truncate'>
              Delivery in 10 minutes
            </span>
            <p className='flex items-center text-[10px] md:text-sm text-gray-500 mt-0.5 font-medium cursor-pointer hover:text-gray-800 transition-colors'>
              <span className="truncate">Unit- 612B, TOWER-A, Unitech B...</span>
              <FaCaretDown className="ml-1 text-gray-400 shrink-0 text-[10px] md:text-xs" />
            </p>
          </div>
        </div>

        {/* 2. Center/Bottom: Search Bar */}
        {/* Mobile par full width (`order-3 w-full`), Desktop par automatic flat spacing (`md:order-none md:flex-1`) */}
        <div className='w-full order-3 mt-3 md:mt-0 md:order-none md:flex-1 bg-gray-50 flex items-center rounded-xl py-2 md:py-3 px-4 border border-gray-100 focus-within:border-green-400 focus-within:bg-white focus-within:shadow-sm transition-all md:mx-6'>
          <IoSearchOutline className='text-base md:text-xl text-gray-500 mr-2 shrink-0' />
          <input 
            type="text" 
            placeholder='Search "milk", "bread" or "chips"' 
            value={searchTerm}
            onChange={handleSearch} 
            className='w-full bg-transparent outline-none text-xs md:text-sm text-gray-800 placeholder-gray-400 font-medium'
          />
        </div>

        {/* 3. Right Side: Login + Cart Container */}
        <div className='flex items-center space-x-4 order-2 md:order-none shrink-0'>
          {/* Login - Hidden on mobile, visible on desktop */}
          <button className='hidden md:block font-bold text-gray-700 hover:text-green-600 text-base transition-colors cursor-pointer px-2'>
            Login
          </button>
          
          {/* Cart Button */}
          <button className='px-3 md:px-4 py-2 md:py-2.5 bg-green-700 flex items-center gap-2 rounded-xl text-white font-bold hover:bg-green-800 transition-all cursor-pointer shadow-sm active:scale-95'>
            <HiOutlineShoppingCart className='text-lg md:text-2xl'/>
            <div className='flex flex-col items-start leading-none text-left'>
              <span className='text-[10px] md:text-xs font-semibold text-green-100'>0 items</span>
              <span className='text-xs md:text-sm font-bold tracking-wide mt-0.5 hidden sm:inline-block'>My Cart</span>
            </div>
          </button>
        </div>

      </div>
    </header>
  )
}