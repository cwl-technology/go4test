"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";

const DomesticEscapes = ({ data }) => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const [loadedSlides, setLoadedSlides] = useState(data?.slice(0, 8));

    const handleSwipe = (swiper) => {
        if (swiper.activeIndex >= loadedSlides.length / 4 && loadedSlides.length < data?.length) {
            setLoadedSlides([...loadedSlides, ...data?.slice(loadedSlides.length, loadedSlides.length + 4)]);
        }
    };

    const priceFormat = (price) => {
        const numericPrice = typeof price === 'string' ? parseInt(price.replace(/,/g, '')) : price;
        return numericPrice?.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        });
    };

    return (
        <section className="py-16 md:px-12 px-4 bg-white container mx-auto">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col gap-10">
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#2453B2]">
                                Domestic Escapes
                            </h2>
                            <p className="text-gray-500 font-medium">
                                Explore breathtaking destinations within India.
                            </p>
                        </div>

                        {/* Navigation Buttons with Tooltips */}
                        <Tooltip.Provider delayDuration={200}>
                            <div className="flex items-center gap-3">
                                <Tooltip.Root>
                                    <Tooltip.Trigger asChild>
                                        <button
                                            ref={prevRef}
                                            className="p-2.5 rounded-full bg-blue-50 text-[#2453B2] hover:bg-[#2453B2] hover:text-white transition-all shadow-sm active:scale-95 disabled:opacity-50"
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
                                            className="p-2.5 rounded-full bg-[#2453B2] text-white hover:bg-blue-800 transition-all shadow-md active:scale-95 disabled:opacity-50"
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

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                        {/* Background Illustration */}
                        <div className="hidden lg:flex lg:col-span-3 items-center justify-center p-4">
                            <div className="relative w-full aspect-[4/5] opacity-40">
                                <Image
                                    src="/assets/img/domestic/bg.webp"
                                    alt="Domestic Decor"
                                    fill
                                    className="object-contain grayscale"
                                />
                            </div>
                        </div>

                        {/* Swiper Slider */}
                        <div className="lg:col-span-9 w-full">
                            <Swiper
                                modules={[Navigation]}
                                spaceBetween={20}
                                slidesPerView={3}
                                onSlideChange={handleSwipe}
                                navigation={{
                                    prevEl: prevRef.current,
                                    nextEl: nextRef.current,
                                }}
                                onBeforeInit={(swiper) => {
                                    swiper.params.navigation.prevEl = prevRef.current;
                                    swiper.params.navigation.nextEl = nextRef.current;
                                }}
                                breakpoints={{
                                    0: { slidesPerView: 1.5, spaceBetween: 15 },
                                    640: { slidesPerView: 2, spaceBetween: 20 },
                                    1024: { slidesPerView: 3, spaceBetween: 20 },
                                }}
                                className="!py-4"
                            >
                                {loadedSlides?.map((ele, ind) =>
                                    ind % 2 === 0 ? (
                                        <SwiperSlide key={ind}>
                                            <div className="flex flex-col gap-6">
                                                {/* Card 1 */}
                                                <Link href={loadedSlides[ind]?.url || "#"} className="group">
                                                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-300">
                                                        <Image
                                                            src={loadedSlides[ind]?.img}
                                                            alt={loadedSlides[ind]?.name}
                                                            fill
                                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                                                        {/* Icon */}
                                                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white shadow-lg border border-white/30 group-hover:bg-[#2453B2] group-hover:border-[#2453B2] transition-all">
                                                            <ArrowUpRight className="w-5 h-5" />
                                                        </div>

                                                        {/* Text */}
                                                        <div className="absolute bottom-6 left-6 text-white">
                                                            <h5 className="text-xl font-bold mb-1">{loadedSlides[ind]?.name}</h5>
                                                            <p className="text-sm text-gray-200">Starting From {priceFormat(loadedSlides[ind]?.price)}</p>
                                                        </div>
                                                    </div>
                                                </Link>

                                                {/* Card 2 */}
                                                {loadedSlides[ind + 1] && (
                                                    <Link href={loadedSlides[ind + 1]?.url || "#"} className="group">
                                                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-300">
                                                            <Image
                                                                src={loadedSlides[ind + 1]?.img}
                                                                alt={loadedSlides[ind + 1]?.name}
                                                                fill
                                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                                                            {/* Icon */}
                                                            <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white shadow-lg border border-white/30 group-hover:bg-[#2453B2] group-hover:border-[#2453B2] transition-all">
                                                                <ArrowUpRight className="w-5 h-5" />
                                                            </div>

                                                            {/* Text */}
                                                            <div className="absolute bottom-6 left-6 text-white">
                                                                <h5 className="text-xl font-bold mb-1">{loadedSlides[ind + 1]?.name}</h5>
                                                                <p className="text-sm text-gray-200">Starting From {priceFormat(loadedSlides[ind + 1]?.price)}</p>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                )}
                                            </div>
                                        </SwiperSlide>
                                    ) : null
                                )}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DomesticEscapes;
