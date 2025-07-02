
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import metupImg from "../../assets/metup.png";
import hydrophonic from "../../assets/hydroponic.jpg";
import composting from "../../assets/composting.jpg";

const Banner = () => {
  const [slides, setSlides] = useState([
    {
      id: 1,
      title: "Composting 101",
      description: "Join our free weekend workshop on home composting techniques.",
      details: "Composting is the managed, aerobic decomposition of organic materials such as grass clippings, leaves, and food scraps by microorganisms. The end product is compost, a biologically stable ...",
      image: `${composting}`,
    },
    {
      id: 2,
      title: "Urban Gardening Meetup",
      description: "Connect with fellow city gardeners and learn space-saving tips.",
      image: `${metupImg}`,
    },
    {
      id: 3,
      title: "Hydroponics Webinar",
      description: "Explore soil-free growing methods with experts in the field.",
      image: `${hydrophonic}`,
    },
  ]);

  return (
    <section className="relative w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
          disabledClass: "hidden",
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        breakpoints={{
          768: {
            navigation: true,
          },
        }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="h-[75vh] sm:h-[85vh] md:h-[90vh] bg-cover bg-center  text-center "
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="bg-black/60 dark:bg-gray-900/60 p-6 sm:p-8 md:p-10  text-white w-full h-full flex items-center lg:items-start justify-center flex-col">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{slide.title}</h2>
                <p className="text-sm sm:text-md md:text-lg mb-6">{slide.description}</p>
                <p className="text-sm lg:w-[50%] lg:text-start sm:text-md md:text-lg mb-6">{slide?.details}</p>
                <button className="bg-green-500 hover:bg-green-600 transition px-5 py-2 rounded">
                  Learn More
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banner;
