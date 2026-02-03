"use client";

import React from "react";
import Image from "next/image";

const OnNews = () => {
    const newsLogos = [
        "1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp",
        "1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"
    ];

    return (
        <section className="py-16 md:px-12 px-4 bg-white container mx-auto overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Title Section */}
                    <div className="lg:w-1/4 w-full text-center lg:text-left">
                        <h4 className="text-2xl md:text-3xl font-bold text-[#2453B2] mb-1">
                            As Seen On
                        </h4>
                        <p className="text-gray-500 font-medium">Featured in News</p>
                    </div>

                    {/* Marquee Section */}
                    <div className="lg:w-3/4 w-full relative">
                        {/* Gradient Fades for Smoothness */}
                        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 hidden md:block" />
                        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 hidden md:block" />

                        <div className="overflow-hidden flex items-center">
                            <div className="animate-marquee flex items-center gap-16 md:gap-24 py-4">
                                {newsLogos.map((img, index) => (
                                    <div key={index} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                                        <div className="relative w-32 h-16 md:w-40 md:h-20">
                                            <Image
                                                src={`/assets/img/news/${img}`}
                                                alt="News Publication"
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OnNews;
