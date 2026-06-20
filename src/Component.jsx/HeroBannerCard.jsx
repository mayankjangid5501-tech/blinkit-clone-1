import React from 'react'

export default function HeroBannerCard({image , title , qty , price}) {
  return (
    <>
    <div className='border border-gray-200 p-4 max-w-[230px] mt-5 ml-4 '>
      <a href="">
            <img src={image} alt="" className='w-40 ' /> </a>
            <div className=' text-[10px] items-start gap-2 flex flex-col' >
              <button className='text-[9px]'>11mins</button>
              <h3 className='text-[13px]'>{title}</h3>
              <p>{qty}</p>
              <div className='flex w-full justify-between'>
                <span>₹{price}</span>
                <button className='bg-green-200 border border-green-500 text-green-500 w-15 p-1 rounded-xl' >Add</button>
              </div>
            </div>
    
    </div>
   
    
    </>
  )
}

