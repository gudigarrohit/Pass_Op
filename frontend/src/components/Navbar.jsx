import React from 'react'
import { IoLogoGithub } from "react-icons/io5";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-md fixed top-0 w-full z-50">
      <div className="flex justify-between items-center px-4 md:px-10 py-4 h-16 max-w-7xl mx-auto">

        <div className="logo font-extrabold text-2xl tracking-wide cursor-pointer hover:scale-105 transition-transform">
          <span className="text-green-600">&lt;</span>
          <span className="text-white">Pass</span>
          <span className="text-green-600">OP/&gt;</span>
        </div>
        <ul className='flex gap-3 md:gap-5 items-center md:text-lg text-sm '>

          {/* <li className="flex md:gap-3 gap-1.5 text-sm md:text-base font-medium">
        <a className="hover:text-green-400 transition-colors duration-300 relative after:content-[''] after:block after:w-0 after:h-[2px] after:bg-green-400 after:transition-all after:duration-300 hover:after:w-full after:absolute after:bottom-[-4px] after:left-0"
          href="#">Home</a>
        <a className="hover:text-green-400 transition-colors duration-300 relative after:content-[''] after:block after:w-0 after:h-[2px] after:bg-green-400 after:transition-all after:duration-300 hover:after:w-full after:absolute after:bottom-[-4px] after:left-0"
          href="#">About
        </a>
        <a className="hover:text-green-400 transition-colors duration-300 relative after:content-[''] after:block after:w-0 after:h-[2px] after:bg-green-400 after:transition-all after:duration-300 hover:after:w-full after:absolute after:bottom-[-4px] after:left-0"
          href="#">Contact</a>
      </li> */}
          <button className="  flex items-center justify-center gap-1 text-lg bg-green-600 text-white rounded-full hover:bg-green-700 w-fit px-3 py-1.5 shadow-md font-semibold m-auto transition transform hover:scale-105 cursor-pointer ">
            <IoLogoGithub className='size-7' />
            <span className='font-bold'>Github</span>
          </button>
        </ul>

      </div>
    </nav>

  )
}

export default Navbar
