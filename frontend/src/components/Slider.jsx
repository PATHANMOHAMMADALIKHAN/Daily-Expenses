
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { assets } from "../assets/assets";

const slidesData = [
  {
    image: assets.slides[0],
    title: "Track Your Expenses",
    desc: "Easily monitor your daily spending",
  },
  {
    image: assets.slides[1],
    title: "Analyze Your Spending",
    desc: "Get graphical insights to save more",
  },
  {
    image: assets.slides[2],
    title: "Plan Ahead",
    desc: "Budget efficiently every month",
  },
];

const Slider = () => {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      loop
      className="w-full"
    >
      {slidesData.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover rounded-lg"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 bg-black/50 text-white p-3 sm:p-4 rounded-md max-w-xs sm:max-w-sm lg:max-w-md">
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold">{slide.title}</h2>
              <p className="text-xs sm:text-sm md:text-base">{slide.desc}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;

