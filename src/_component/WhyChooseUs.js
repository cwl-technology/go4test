"use client";

import React, { useMemo } from 'react';
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const WhyChooseUs = ({ isHome }) => {
    const features = useMemo(() => ([
        {
            img: "/assets/img/why/1.png",
            title: "Handpicked Stays with Friendly Hosts",
            desc: "All our accommodations are verified, pre-checked for quality and hygiene.",
        },
        {
            img: "/assets/img/why/2.png",
            title: "2500+ Trips Hosted PAN India & Abroad",
            desc: "From group trips to custom tours exploring diverse landscapes, cultures & lots more.",
        },
        {
            img: "/assets/img/why/3.png",
            title: "Solo Travel Friendly Trips for All",
            desc: "We provide absolutely safe and comfortable environment for solo travellers.",
        },
        {
            img: "/assets/img/why/4.png",
            title: "Trip Itineraries Curated with Love",
            desc: "Trip plans handcrafted by destination experts for hassle-free travel experience.",
        },
        {
            img: "/assets/img/why/5.png",
            title: "8 Years of On-Ground Experience",
            desc: "Being in Tourism industry for last 8 years, we put our heart in planning your trips.",
        },
        {
            img: "/assets/img/why/6.png",
            title: "Rated 4.8 Stars on Google Reviews",
            desc: "Our growth lies in the memorable travel experiences we provide to our travellers.",
        },
        {
            img: "/assets/img/why/7.png",
            title: "Hassle-Free Booking Process",
            desc: "Seamless booking process on all our trips with the help of our travel experts.",
        },
        {
            img: "/assets/img/why/8.png",
            title: "Filtering Like-Minded Travellers",
            desc: "We make sure to bring only like-minded travellers on basis of age, gender, comfort etc.",
        },
        {
            img: "/assets/img/why/9.png",
            title: "Experienced & Cool Trip Captains",
            desc: "We appoint friendly trip leaders with strong leadership qualities & high spirit!",
        },
    ]), []);

    return (
        <section className="py-20 md:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-12">
                {/* Section Title */}
                <div className="text-center mb-16 space-y-4">
                    <h4 className={`text-4xl md:text-5xl font-extrabold text-[#2453B2] tracking-tight`}>
                        Why Choose Go4Explore??
                    </h4>
                    <div className="h-1.5 w-32 bg-yellow-400 rounded-full mx-auto" />
                </div>

                {/* Desktop View: Grid */}
                <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col gap-6 group">
                            <div className="w-16 h-16 relative flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300">
                                <Image
                                    src={feature.img}
                                    alt={feature.title}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="space-y-3">
                                <h5 className="text-xl font-bold text-gray-800 leading-snug group-hover:text-[#2453B2] transition-colors">
                                    {feature.title}
                                </h5>
                                <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium">
                                    {feature.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile View: Swiper */}
                <div className="md:hidden">
                    <Swiper
                        modules={[Pagination]}
                        spaceBetween={20}
                        slidesPerView={1.2}
                        centeredSlides={true}
                        pagination={{
                            clickable: true,
                            dynamicBullets: true
                        }}
                        breakpoints={{
                            576: { slidesPerView: 2, centeredSlides: false },
                        }}
                        className="!pb-14"
                    >
                        {features.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="bg-gray-50/50 p-8 rounded-[2.5rem] h-full flex flex-col items-center text-center gap-6 border border-gray-100 shadow-sm">
                                    <div className="w-20 h-20 relative">
                                        <Image
                                            src={item.img}
                                            alt={item.title}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <h5 className="text-xl font-bold text-gray-800 leading-snug">
                                            {item.title}
                                        </h5>
                                        <p className="text-gray-500 text-sm leading-relaxed font-medium">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
