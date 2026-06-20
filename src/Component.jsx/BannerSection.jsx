import React from 'react'

export default function BannerSection() {
  return (
    <div className='grid  lg:grid-cols-3 gap-4  p-4 w-[85%] md:grid-cols-2
     justify-center sm:grid-cols-1 '>
        <a href="#">
            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" alt="" />
        </a>
        <a href="#">
            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/pet_crystal_WEB-1.png" alt="" />
        </a>
        <a href="#">
            <img src="http://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/baby_crystal_WEB-1.png" alt="" />
        </a>
      
    </div>
  )
}
