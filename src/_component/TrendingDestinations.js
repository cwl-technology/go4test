"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";
import Image from "next/image";
import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { homePageDestination } from "@/_utils/store";

export default function TrendingDestinations() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const [loadedSlides, setLoadedSlides] = useState(homePageDestination?.slice(0, 9));

    const handleSwipe = (swiper) => {
        if (swiper.activeIndex >= 1 && loadedSlides.length < homePageDestination?.length) {
            setLoadedSlides([...loadedSlides, ...homePageDestination?.slice(loadedSlides.length, loadedSlides.length + 9)]);
        }
    };

    return (
        <section className="py-16 md:px-12 px-4 bg-white container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-8">
                    {/* Header Row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2453B2] flex items-center gap-3">
                                Trending Destinations
                                <div className="bg-blue-50 p-2 rounded-full">
                                    <TrendingUp className="w-6 h-6 text-[#2453B2]" />
                                </div>
                            </h2>
                        </div>

                        {/* Custom Navigation buttons with Radix Tooltips */}
                        <Tooltip.Provider delayDuration={200}>
                            <div className="flex items-center gap-3">
                                <Tooltip.Root>
                                    <Tooltip.Trigger asChild>
                                        <button
                                            ref={prevRef}
                                            className="p-2.5 rounded-full bg-blue-50 text-[#2453B2] hover:bg-[#2453B2] hover:text-white transition-all shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <ChevronLeft className="w-6 h-6" />
                                        </button>
                                    </Tooltip.Trigger>
                                    <Tooltip.Portal>
                                        <Tooltip.Content className="bg-gray-900 text-white text-[12px] px-3 py-1.5 rounded-md shadow-lg" sideOffset={5}>
                                            Previous
                                            <Tooltip.Arrow className="fill-gray-900" />
                                        </Tooltip.Content>
                                    </Tooltip.Portal>
                                </Tooltip.Root>

                                <Tooltip.Root>
                                    <Tooltip.Trigger asChild>
                                        <button
                                            ref={nextRef}
                                            className="p-2.5 rounded-full bg-[#2453B2] text-white hover:bg-blue-800 transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <ChevronRight className="w-6 h-6" />
                                        </button>
                                    </Tooltip.Trigger>
                                    <Tooltip.Portal>
                                        <Tooltip.Content className="bg-gray-900 text-white text-[12px] px-3 py-1.5 rounded-md shadow-lg" sideOffset={5}>
                                            Next
                                            <Tooltip.Arrow className="fill-gray-900" />
                                        </Tooltip.Content>
                                    </Tooltip.Portal>
                                </Tooltip.Root>
                            </div>
                        </Tooltip.Provider>
                    </div>

                    {/* Slider Container */}
                    <div className="relative pt-4">
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={20}
                            slidesPerView={8}
                            navigation={{
                                prevEl: prevRef.current,
                                nextEl: nextRef.current,
                            }}
                            onSlideChange={handleSwipe}
                            onBeforeInit={(swiper) => {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }}
                            breakpoints={{
                                0: { slidesPerView: 2, spaceBetween: 10 },
                                640: { slidesPerView: 3, spaceBetween: 10 },
                                768: { slidesPerView: 4, spaceBetween: 10 },
                                1024: { slidesPerView: 6, spaceBetween: 10 },
                                1280: { slidesPerView: 8, spaceBetween: 10 },
                            }}
                            // className="!overflow-visible"
                        >
                            {loadedSlides?.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div className="flex flex-col gap-10 py-4">
                                        {[
                                            { data: item.top, url: item.internationalSlug },
                                            { data: item.bottom, url: item.domesticSlug }
                                        ].map((place, i) => (
                                            <Link
                                                key={i}
                                                href={place.url || ""}
                                                className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1"
                                            >
                                                <div className="relative w-full aspect-[3.5/5] overflow-hidden rounded-full shadow-sm group-hover:shadow-xl transition-all duration-300">
                                                    <Image
                                                        src={place.data.src}
                                                        alt={place.data.name}
                                                        fill
                                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12vw"
                                                    />
                                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                                </div>
                                                <h5 className="font-semibold text-gray-700 text-[14px] md:text-[15px] group-hover:text-[#2453B2] transition-colors capitalize">
                                                    {place.data.name}
                                                </h5>
                                            </Link>
                                        ))}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
}
