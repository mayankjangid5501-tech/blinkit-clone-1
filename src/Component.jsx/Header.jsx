import React from 'react'
import { FaSearch } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";

export default function Header() {
  return (
   <div className="max-w-full shadow  h-21.5 p-3 flex ">
    <div className='w-[10%] -mt-8    '>
    <a href="#">
        <img src="/1.webp" alt=""  />
    </a>
   
    </div>
    <div> <h2 className=' ml-17 font-bold text-[18px] mt-2 '>Delivery in 17 minutes </h2>
    <p className='ml-17  text-[13px]'> 1, Tonk Rd, behind Big Bazaar</p>
    </div>


    <div className='ml-29 w-98.5 bg-gray-50 h-12  rounded-xl  border border-gray-200 mt-2  relative'>
        <FaSearch  className='absolute mt-4.5 ml-3'/>
        <input type="text" className='ml-10 mt-3 '
        placeholder='Search for Product, Brands '
          />
    </div>
    <div className='ml-25 mt-3 text-2xl text-gray-400'>Login</div>

    <div className='  mt-1 w-27.5 h-14 bg-gray-300 ml-15 border  border-gray-200 relative rounded-xl'>
        <MdOutlineShoppingCart className='absolute mt-4 ml-2 text-2xl text-white'/>
        
       <button className='absolute mt-3.5 ml-9 text-white  '>My Cart</button>
    </div>




    </div>
    
  )
}
