import React from 'react'
import ProductCard from '../components/ProductCard'
// import products from '../utils/dummyProducts'
import CategoriesSlider from '../components/CategoriesSlider'
import HomeBanner from '../components/HomeBanner'
import HeroBanner from '../components/HeroBanner'
import homeSections from '../utils/homesections'
import ProductCarousel from '../components/ProductCarousel'
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (<div className='relative mx-auto w-full max-w-[1184px] px-3 sm:px-4'>
 
  <CategoriesSlider/>
  <HomeBanner/>
  <HeroBanner/>
  
    {homeSections.map((section)=>(
      <ProductCarousel key={section.id}
      title={section.title}
      products={section.products}
      onViewAll={()=>navigate("/products")}
      />
    ))}
    </div>
   
  )
}

export default Home