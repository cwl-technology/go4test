"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { cloudFrontUrl } from "@/_utils/api";
import "swiper/css";
import "swiper/css/navigation";

const Wanderlust = ({ delayTime = 5000 }) => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const sectionRef = useRef(null);
    const [delayVideo, setDelayVideo] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null);
    const [swiperInstance, setSwiperInstance] = useState(null);

    const slides = [
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/1.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-1.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/2.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-2.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/3.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-3.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/4.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-4.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/5.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-5.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/6.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-6.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/v-7.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-7.mp4`,
        },
        {
            thumbImage: `${cloudFrontUrl}/assets/images/img/wanderlust/v-8.webp`,
            video: `${cloudFrontUrl}/assets/images/img/wanderlust/v-8.mp4`,
        },
    ];

    useEffect(() => {
        if (swiperInstance && prevRef.current && nextRef.current) {
            swiperInstance.params.navigation.prevEl = prevRef.current;
            swiperInstance.params.navigation.nextEl = nextRef.current;
            swiperInstance.navigation.destroy();
            swiperInstance.navigation.init();
            swiperInstance.navigation.update();
        }
    }, [swiperInstance]);

    const toggleMute = (index) => {
        setActiveIndex(prev => (prev === index ? null : index));
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting) {
                    setActiveIndex(null);
                }
            },
            { threshold: 0 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    useEffect(() => {
        let timeout;
        if (delayTime) {
            timeout = setTimeout(() => {
                setDelayVideo(true);
            }, delayTime);
        }
        return () => clearTimeout(timeout);
    }, [delayTime]);

    return (
        <section className="py-20 px-4 md:px-12 bg-white" ref={sectionRef}>
            <div className="max-w-7xl mx-auto border border-gray-100 rounded-[2.5rem] bg-white p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div className="space-y-2">
                        <h4 className="text-3xl md:text-4xl font-extrabold text-[#2453B2]">
                            Fuel Your Wanderlust
                        </h4>
                        <p className="text-gray-500 font-medium">
                            Ever growing travel community of 200K+ Explorers!
                        </p>
                    </div>

                    <Tooltip.Provider delayDuration={200}>
                        <div className="flex items-center gap-3">
                            <Tooltip.Root>
                                <Tooltip.Trigger asChild>
                                    <button
                                        ref={prevRef}
                                        className="p-3 rounded-full bg-white text-[#2453B2] hover:bg-[#2453B2] hover:text-white transition-all shadow-xl border border-gray-100 active:scale-95 disabled:opacity-50"
                                    >
                                        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                                    </button>
                                </Tooltip.Trigger>
                                <Tooltip.Portal>
                                    <Tooltip.Content className="bg-gray-900 text-white text-[12px] px-3 py-1.5 rounded-md shadow-lg z-[60]" sideOffset={5}>
                                        Previous
                                        <Tooltip.Arrow className="fill-gray-900" />
                                    </Tooltip.Content>
                                </Tooltip.Portal>
                            </Tooltip.Root>

                            <Tooltip.Root>
                                <Tooltip.Trigger asChild>
                                    <button
                                        ref={nextRef}
                                        className="p-3 rounded-full bg-[#2453B2] text-white hover:bg-blue-800 transition-all shadow-xl active:scale-95 disabled:opacity-50"
                                    >
                                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                                    </button>
                                </Tooltip.Trigger>
                                <Tooltip.Portal>
                                    <Tooltip.Content className="bg-gray-900 text-white text-[12px] px-3 py-1.5 rounded-md shadow-lg z-[60]" sideOffset={5}>
                                        Next
                                        <Tooltip.Arrow className="fill-gray-900" />
                                    </Tooltip.Content>
                                </Tooltip.Portal>
                            </Tooltip.Root>
                        </div>
                    </Tooltip.Provider>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left Side: Decorative Background */}
                    <div className="hidden lg:block lg:col-span-3">
                        <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-inner bg-gray-50 flex items-center justify-center group">
                            <Image
                                src="/assets/img/wanderlust/bg.webp"
                                alt="Wander Escapes"
                                fill
                                className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-1000"
                            />
                            {/* Decorative Floating Hearts/Likes Pattern (Simulated by Image) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                        </div>
                    </div>

                    {/* Right Side: Swiper Reels */}
                    <div className="lg:col-span-9 w-full">
                        <Swiper
                            modules={[Navigation]}
                            loop={true}
                            slidesPerView={3}
                            spaceBetween={20}
                            onSwiper={setSwiperInstance}
                            breakpoints={{
                                0: { slidesPerView: 1.5, spaceBetween: 15 },
                                576: { slidesPerView: 2, spaceBetween: 20 },
                                768: { slidesPerView: 2, spaceBetween: 20 },
                                1024: { slidesPerView: 2.5, spaceBetween: 20 },
                                1280: { slidesPerView: 3, spaceBetween: 20 },
                            }}
                            // className="!overflow-visible"
                        >
                            {slides.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <div className="relative aspect-[9/16] w-full rounded-3xl overflow-hidden shadow-2xl bg-gray-100 group">
                                        {/* Thumbnail / Loading State */}
                                        <Image
                                            src={img.thumbImage}
                                            alt="Wanderlust Reel"
                                            fill
                                            className="object-cover transition-opacity duration-500"
                                            sizes="300px"
                                        />

                                        {/* Video Layer */}
                                        {delayVideo && (
                                            <video
                                                autoPlay
                                                loop
                                                muted={activeIndex !== index}
                                                className="absolute inset-0 w-full h-full object-cover z-10"
                                                playsInline
                                                preload="metadata"
                                            >
                                                <source src={img.video} type="video/mp4" />
                                            </video>
                                        )}

                                        {/* Mute Button Overlay */}
                                        <button
                                            className="absolute bottom-4 right-4 z-20 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20 hover:bg-black/60 transition-all active:scale-90"
                                            onClick={() => toggleMute(index)}
                                            aria-label={activeIndex === index ? "Mute" : "Unmute"}
                                        >
                                            {activeIndex === index ? (
                                                <Volume2 className="w-5 h-5 fill-current" />
                                            ) : (
                                                <VolumeX className="w-5 h-5" />
                                            )}
                                        </button>

                                        {/* Gradient Overlay for Aesthetics */}
                                        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/20 to-transparent z-[5]" />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Wanderlust;
