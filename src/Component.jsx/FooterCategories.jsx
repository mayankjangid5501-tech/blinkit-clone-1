import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";
import { BsFillThreadsFill } from "react-icons/bs";



export default function FooterCategories() {
  return (
    <>
    <div className='flex '>
        <p className='ml-40 mt-12 text-[#666]'>Blinkit Commerce Private Limited,2016-2026</p>
        <h2 className='mt-12 ml-22 font-bold'>Download App</h2>
        <a href="#"> <img src="https://blinkit.com/d61019073b700ca49d22.png" alt=""  className='w-25 mt-12 ml-5' /></a>
        <a href="#"><img src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="" className='w-25 mt-12 ml-3' /></a>
        <FaFacebook className=' mt-11 text-4xl ml-5'/>
        <BsTwitterX className=' mt-11 text-4xl ml-5'/>
        <RiInstagramFill  className=' mt-11 text-4xl ml-5'/>
        <FaLinkedin className=' mt-11 text-4xl ml-5' />

        <BsFillThreadsFill  className=' mt-11 text-4xl ml-5'/>


      
    </div>
    <div className='text-[#666] mt-5 '>
        <p>"Blinkit" is owned & managed by "Blinkit Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to "GROFFR.COM" which is a real estate services business operated by "Redstone Consultancy Service Private Limited".</p>
    </div>
    </>
  )
}
