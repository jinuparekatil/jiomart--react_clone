import React from 'react'
import { Navigation, Pagination , Autoplay} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const banners = [
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1765649202_Kitchen_Dining_Essentials_.jpg",
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1765649210_Home_Furnishings__Decor.jpg",
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1765649237_Winter_Munchies_Hot_Sips_.jpg",
  "https://www.jiomart.com/images/cms/aw_rbslider/slides/1765649245_Dry_Fruit_Picks.jpg",
];


function HeroBanner() {
  return (
    <section className='mx-auto max-w-[1184px] px-2 sm:px-4 mt-6 sm:mt-10'>

        <Swiper
        className='pb-8'
            modules={[Navigation,Pagination, Autoplay]}
            autoplay={{
                delay:4000,
                disableOnInteraction:false,
            }}
            loop = {true}
            slidesPerView={3}
            spaceBetween={8}
            // navigation
            onBeforeInit={(swiper) => {
            swiper.params.pagination.el = ".hero-pagination";
            }}
            pagination= {{clickable:true}}
            breakpoints={{
            0: { slidesPerView: 1.1 },
            640: { slidesPerView: 1.8 },
            1024: { slidesPerView: 3 },
            }}
        >
            {banners.map((img,index)=>(
                
                     <SwiperSlide key={index}>
                        <div className='overflow-hidden rounded-xl'>
                            <img src={img} alt="banner"   className="
    w-full
    aspect-[4/3]
    sm:aspect-[16/9]
    object-cover
  "/>
                        </div>
                     </SwiperSlide>
                
            ))}
        </Swiper>
                          <div className="hero-pagination flex justify-center mt-3" />


    </section>
    
  )
}

export default HeroBanner