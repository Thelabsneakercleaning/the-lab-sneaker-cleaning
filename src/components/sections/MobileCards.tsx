"use client";

import "swiper/css";
import "swiper/css/pagination";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

const cards = [
  {
    title: "Our Work",
    subtitle: "BEFORE & AFTER",
    description:
      "See real before and after transformations from our premium sneaker and luxury bag cleaning services.",
    image: "/images/our-work-v2.png",
    link: "/our-work",
  },
  {
    title: "Book Your Clean",
    subtitle: "ONLINE BOOKING",
    description:
      "Choose your service and book your clean in just a few simple steps.",
    image: "/images/Book-your-clean-v2.png",
    link: "/book",
  },
  {
    title: "Contact Us",
    subtitle: "GET IN TOUCH",
    description:
      "Questions, collections or bookings? We'd love to hear from you.",
    image: "/images/contact-v2.png",
    link: "/contact",
  },
];

export default function MobileCards() {
  return (
    <div className="md:hidden px-5 overflow-hidden">
      <Swiper
  modules={[Pagination]}
  spaceBetween={16}
  slidesPerView={1.05}
  pagination={{ clickable: true }}
>
        {cards.map((card) => (
          <SwiperSlide key={card.title}>
            <a href={card.link} className="block">
              <div className="overflow-hidden rounded-3xl">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={700}
                  height={900}
                  className="h-[430px] w-full object-cover"
                />
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
                  {card.subtitle}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-black">
                  {card.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {card.description}
                </p>

                <p className="mt-8 font-semibold text-[#00ADE4]">
                  Explore →
                </p>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}