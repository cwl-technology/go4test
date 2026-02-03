"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import * as Tooltip from "@radix-ui/react-tooltip";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Deals = ({ data, delayTime = 5000 }) => {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [delayVideo, setDelayVideo] = useState(false);

    useEffect(() => {
        if (swiperInstance && prevRef.current && nextRef.current) {
            swiperInstance.params.navigation.prevEl = prevRef.current;
            swiperInstance.params.navigation.nextEl = nextRef.current;
            swiperInstance.navigation.destroy();
            swiperInstance.navigation.init();
            swiperInstance.navigation.update();
        }
    }, [swiperInstance]);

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
        <section className="py-12 md:px-12 px-4 max-w-7xl w-full mx-auto">
            <div className="max-w-7xl mx-auto relative group/section">
                <Swiper
                    modules={[Navigation, Pagination]}
                    loop
                    slidesPerView={1}
                    onSwiper={setSwiperInstance}
                    pagination={{
                        clickable: true,
                        el: ".custom-deals-pagination",
                    }}
                    className="rounded-[2.5rem] overflow-hidden shadow-2xl"
                >
                    {data?.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className="relative aspect-[16/6] md:aspect-[21/7] w-full overflow-hidden bg-gray-100">
                                <Link href={slide.link} className="block w-full h-full">
                                    <Image
                                        src={slide.image}
                                        alt="Deal Banner"
                                        fill
                                        className="object-cover"
                                        priority={index === 0}
                                    />
                                    {delayVideo && (
                                        <>
                                            <video
                                                src={slide.desktop}
                                                autoPlay
                                                muted
                                                loop
                                                className="absolute inset-0 w-full h-full object-cover hidden md:block"
                                                playsInline
                                                preload="metadata"
                                            />
                                            <video
                                                src={slide.mobile}
                                                autoPlay
                                                muted
                                                loop
                                                className="absolute inset-0 w-full h-full object-cover md:hidden"
                                                playsInline
                                                preload="metadata"
                                            />
                                        </>
                                    )}
                                    <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors duration-500" />
                                </Link>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Pagination (Mobile Only visually) */}
                <div className="custom-deals-pagination flex justify-center gap-2 mt-6 md:hidden" />

                {/* Navigation Buttons (Desktop) */}
                <Tooltip.Provider delayDuration={200}>
                    <div className="hidden md:flex absolute -bottom-6 right-0 items-center gap-3 z-20">
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <button
                                    ref={prevRef}
                                    className="p-3 rounded-full bg-white text-[#2453B2] hover:bg-[#2453B2] hover:text-white transition-all shadow-xl border border-gray-100 active:scale-95 disabled:opacity-50"
                                >
                                    <ChevronLeft className="w-6 h-6" />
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
                                    <ChevronRight className="w-6 h-6" />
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
        </section>
    );
};

export default Deals;
