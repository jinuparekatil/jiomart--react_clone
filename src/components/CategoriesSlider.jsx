import React, { useRef, useState } from 'react'
import { Swiper,SwiperSlide } from 'swiper/react'
import { Navigation } from "swiper/modules";


const categories = [
  {
    name: "Smart Buys",
    img: "https://www.jiomart.com/images/cms/wysiwyg/common/bestdealsrevised.png?v=1764518857"
  },
  {
    name: "Everything Store",
    img: "https://www.jiomart.com/images/cms/wysiwyg/common/everythingstore.png?v=1758536084"
  },
  {
    name: "Everyday Essentials",
    img: "https://www.jiomart.com/images/cms/section/homeimage/1752731900_everyday_essentials_v1.jpg"
  },
  {
    name: "Happy Hour Coupon",
    img: "https://www.jiomart.com/images/cms/wysiwyg/common/happyhour.png?v=1757760341"
  },
  // Add all categories...
   {
    name: "Home & Lifestyle",
    img: "https://www.jiomart.com/images/cms/section/category-url/12806/8582.png?im=Resize=(200,200)"
  },
  {
    name: "99 to 999 store",
    img: "https://www.jiomart.com/images/cms/section/homeimage/1751348317_99_999_v3.gif?im=Resize=(200,200)"
  },
  {
    name: "Smartphone Deals",
    img: "https://www.jiomart.com/images/cms/wysiwyg/common/smartphonedeals.gif?v=1760101776?im=Resize=(200,200)"
  },

   {
    name: "Fashion",
    img: "https://www.jiomart.com/images/cms/section/category-url/12806/3.png?im=Resize=(200,200)"
  },
  {
    name: "Electronics",
    img: "https://www.jiomart.com/images/cms/section/category-url/12806/4.png?im=Resize=(200,200)"
  },
  {
    name: "Groceries ",
    img: "https://www.jiomart.com/images/cms/section/category-url/12806/2.png?im=Resize=(200,200)"
  },
  {
    name: "Global Store",
    img: "https://www.jiomart.com/images/cms/section/homeimage/1753352534_Global_store.png?im=Resize=(200,200)"
  },
    {
    name: "Milkbasket ",
    img: "https://www.jiomart.com/images/cms/section/homeimage/1747323837_Milk_Basket.png?im=Resize=(200,200)"
  },
];

function CategoriesSlider() {
      const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  return (
    <div className="border-b border-gray-200">

    <div className="relative mx-auto px-2 sm:px-4
 ">
      <div className="swiper-home-top-nav-btn-prev" />

      <Swiper
        modules={[Navigation]}
                onSwiper={(swiper) => (swiperRef.current = swiper)}

        onBeforeInit={(swiper) => {
          swiper.params.navigation.nextEl =
            ".swiper-home-top-nav-btn-next";
          swiper.params.navigation.prevEl =
            ".swiper-home-top-nav-btn-prev";
        }}
        navigation
        slidesPerView={4}
        spaceBetween={10}
         breakpoints={{
            0: { slidesPerView: 3 },   // mobile
            640: { slidesPerView: 4 }, // tablet
            768: { slidesPerView: 5 }, // large tablet
            1024: { slidesPerView: 6 } // desktop
          }}
      >
        {categories.map((item, index) => (
        <SwiperSlide key={index}>
  <div 
   onClick={() => {
                setActiveIndex(index);
                swiperRef.current?.slideTo(index);
              }}
  className={`relative cursor-pointer flex flex-col sm:flex-row items-center gap-2 pb-3 ${
                activeIndex === index
                  ? "text-[#0078ad] font-medium"
                  : "text-gray-700"
              }`}
            >
    <img
      src={item.img}
      className="w-10 h-10 rounded-full shrink-0"
      alt={item.name}
    />

    <span
      className="
        text-xs md:text-sm
        leading-tight
        max-w-20
        lg:max-w-[110px]
        text-left
        break-word
      "
    >
      {item.name}
    </span>
  </div>
</SwiperSlide>


        ))}
      </Swiper>

      <div className="swiper-home-top-nav-btn-next" />
    </div>
     </div>
  );
}

export default CategoriesSlider;