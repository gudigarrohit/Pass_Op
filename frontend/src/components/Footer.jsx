import React from 'react'


const Footer = () => {
  return (
    <div className='bg-slate-900 flex  text-white flex-col justify-center items-center py-1 fixed bottom-0 w-full right-0'>
   <div className="logo font-extrabold text-[1.4rem] tracking-wide cursor-pointer hover:scale-105 transition-transform">
          <span className="text-green-600">&lt;</span>
          <span className="text-white">Pass</span>
          <span className="text-green-600">OP/&gt;</span>
        </div>
      <h1 className='text-[1rem] flex font-semibold items-center justify-center '>Created with by <img src="icons/cool.png" className='invert size-8 ' alt="" /><span className='font-bold'> ___rohittt__04___</span></h1>
    </div>
  )
}

export default Footer
