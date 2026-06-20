import React from 'react'
import Header from './Component.jsx/Header'
import HeroSection from './Component.jsx/HeroSection'
import BannerSection from './Component.jsx/BannerSection'
import PromoBannerSection from './Component.jsx/PromoBannerSection'
import HeroBannerSection from './Component.jsx/HeroBannerSection'
import FooterSection from './Component.jsx/FooterSection'
import FooterCategories from './Component.jsx/FooterCategories'

export default function App() {
  return (
    <div className='overflow-x-hidden'>
      <Header/>
      <HeroSection/>
      <BannerSection/>
      <PromoBannerSection/>
      <HeroBannerSection />
     
     
      <FooterSection />
      <FooterCategories/>
      
      

      
    </div>
  )
}
