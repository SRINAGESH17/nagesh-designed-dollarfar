// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./PropertySlider.module.css";

// import required modules
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import { useNavigate } from "react-router-dom";

export default function PropertiesList() {
  const navigate = useNavigate();
  const handleBrowseAll = () => {
    navigate("/invest");
    window.scrollTo(0, 0);
  };

  return (
    <section className="md:px-[4rem] px-[0.3rem] md:mb-[7.5rem] mb-[4rem]">
      <div>
        <div className="pb-[1.5rem] flex md:flex-row flex-col justify-between items-center">
          <h3 className="lg:text-[3rem] md:text-[2.5rem] text-[2rem] font-semibold leading-[2.37rem] md:mb-0 mb-[1rem]">
            Property Listings
          </h3>
          <button
            onClick={handleBrowseAll}
            className="bg-[#24B24B] hover:bg-[#000] hover:text-[#fff] duration-300 px-[3rem] py-[1rem] font-semibold"
          >
            Browse all
          </button>
        </div>
        <p className="text-[1.25rem] md:text-left text-center">
          Our listings are spread across Bangalore, Mumbai, Hyderabad and Pune.
        </p>
      </div>

      {/* Property list container  */}
      <div className="md:mt-[3.68rem] mt-[1rem]">
        <div>
          <Swiper
            slidesPerView={3}
            navigation={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: true,
            }}
            breakpoints={{
              200: {
                slidesPerView: 1,
                spaceBetween: 40,
              },

              900: {
                slidesPerView: 2,
                spaceBetween: 40,
              },

              1000: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination, Navigation, Autoplay]}
            className="mySwiper"
          >
            <SwiperSlide className="md:mb-[3rem] mb-[1.5rem]">
              <p>Slider 1</p>
            </SwiperSlide>
            <SwiperSlide className="md:mb-[3rem] mb-[1.5rem]">
              <p>Slider 2</p>
            </SwiperSlide>
            <SwiperSlide className="md:mb-[3rem] mb-[1.5rem]">
              <p>Slider 3</p>
            </SwiperSlide>
            <SwiperSlide className="md:mb-[3rem] mb-[1.5rem]">
              <p>Slider 4</p>
            </SwiperSlide>
            <SwiperSlide className="md:mb-[3rem] mb-[1.5rem]">
              <p>Slider 5</p>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}
