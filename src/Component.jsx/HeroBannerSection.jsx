import React from 'react'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import './styles.css';

// import required modules
import { Pagination } from 'swiper/modules';
import HeroBannerCard from './HeroBannerCard';
const products =[
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/735bf21f-8827-4706-991a-3fce6076e758.png",
        title: "Brown Rolling Paper 64 sheets + 64 tips & Crushing Tray - Blaze Up",
        qty:"64pcs",
        price:"199",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1779852872385-207.png",
        title: "Slim & Long Smoking Filter with Holie & Rolling Paper - Slimjim",
        qty:"100pcs",
        price:"149",
    } ,
   {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/08fc577f-5578-47c3-82fe-b8a07440a74e.png",
        title: "Cigarette Smoking Filter - Nicofree",
        qty:"21pcs",
        price:"239",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/25cf9c8e-dd48-4c82-8847-e9eb1924fea1.png",
        title: "Pre-Rolled Rolling Paper (Brown) with Crushing Tray - Blaze Up",
        qty:"20pcs",
        price:"199",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/161227ca-a7d6-433a-98ef-ebae96535f1e.png",
        title: "Pre Rolled Cones Rolling Paper (White) with Crushing Tray - Blaze Up",
        qty:"20pcs",
        price:"199",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/91a770b7-7a09-4970-8a8c-ff32b75fa3e1.png",
        title: "Rolling Paper Booklet & Filter (33 Sheets - TRP Essentials",
        qty:"33pcs",
        price:"99",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/944b7f58-d1ad-4fe6-9071-f1fa9d95f10d.png",
        title: "Rolling Paper with Crusher Tray - 4us",
        qty:"33pcs",
        price:"177",
    } ,
    {
        image: "http://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=450/da/cms-assets/cms/product/0f8ebd88-7b67-4542-bda1-87f8182d767d.png",
        title: "Ultimate Rolling Paper with Filter Tips & Crushing Tray (King Size, Bleached) - Mozo",
        qty:"32pcs",
        price:"88",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=85,metadata=none,w=480,h=480/da/cms-assets/cms/product/rc-upload-1774357330113-155.jpg",
        title: "Perfect Rolled Cones (Natural) - Bongchie",
        qty:"3pcs",
        price:"45",
    } ,
    {
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=85,metadata=none,w=480,h=480/da/cms-assets/cms/product/f1aed79b-7b13-47de-aa93-10d5e833c66e.jpg",
        title: "Perfect Pre Rolled Cones - Bongchie",
        qty:"10pcs",
        price:"150",
    } ,
    
  

]


export default function HeroBannerSection() {
  return (
     <>
     <h2 className='ml-4 text-2xl font-bold mt-4'>Rolling paper & tobacco</h2>
    
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination]}
        className="mySwiper"
      > {
       products.map((item , index)=>{
            return(
                 <SwiperSlide key={index}><HeroBannerCard 
                 image={item.image}
                 title={item.title}
                 qty={item.qty}
                 price={item.price}/></SwiperSlide>
            )
        })
     }
      
      
              </Swiper>
    </>
  )
}
