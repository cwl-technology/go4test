"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const categoryData = [
    {
        title: "Backpacking Trips",
        href: "/trips-category/backpacking-trips",
        img: "/assets/img/category/1.png"
    },
    {
        title: "Weekend Getaways",
        href: "/trips-category/weekend-trips",
        img: "/assets/img/category/2.png"
    },
    {
        title: "International Trips",
        href: "/trips-category/international-trips",
        img: "/assets/img/category/3.png"
    },
    {
        title: "Adventure Treks",
        href: "/trips-category/trekking",
        img: "/assets/img/category/4.png"
    },
    {
        title: "Honeymoon Trips",
        href: "/trips-category/honeymoon-packages",
        img: "/assets/img/category/5.png"
    },
    {
        title: "Corporate Trips",
        href: "/corporate-tours",
        img: "/assets/img/category/6.png"
    }
];

export default function Categories() {
    return (
        <section className="py-16 md:px-12 px-4 bg-white container mx-auto">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-12 items-start">
                    {/* Header Section */}
                    <div className="lg:w-1/4">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2453B2] mb-4">
                            Explore <span className="text-gray-900">Categories</span>
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            Discover destinations that match your vibe, Trips tailored to
                            your preferences.
                        </p>
                    </div>

                    {/* Categories Grid */}
                    <div className="lg:w-3/4 w-full">
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6">
                            {categoryData.map((item, index) => (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className="group relative flex flex-col items-center justify-center bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
                                >
                                    <div className="relative w-16 h-16 mb-4 transition-transform duration-300 group-hover:scale-110">
                                        <Image
                                            src={item.img}
                                            alt={item.title}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <h5 className="text-[13px] md:text-[14px] font-bold text-gray-800 group-hover:text-[#2453B2] transition-colors leading-tight">
                                        {item.title}
                                    </h5>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
