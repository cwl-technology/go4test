"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const GoFeatures = () => {
    const [isGif, setIsGif] = useState(true);
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                setIsGif(false);
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [isVisible]);

    const features = [
        {
            img: "/assets/img/features/1.webp",
            title: "Choose Your Travel Destination",
            text: "From a buffet of trip itineraries handcrafted by our travel experts.",
        },
        {
            img: "/assets/img/features/2.webp",
            title: "Ask Queries & Book Your Trip!",
            text: "Connect with us over a call, solve your queries and book your trip.",
        },
        {
            img: "/assets/img/features/3.webp",
            title: "Ohai, Your Trip Day Has Arrived",
            text: "Keep your spirit high & pack your bags for a lifetime experience.",
        },
        {
            img: "/assets/img/features/4.webp",
            title: "Share #InstaPerfect Memories...",
            text: "Flaunt your travel memories over social media with your dear ones.",
        },
    ];

    return (
        <section
            className="relative py-20 px-4 md:px-12 overflow-hidden flex items-center min-h-[700px]"
            style={{
                backgroundImage: "url('/assets/img/features/bg.webp')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-[#2453B2]/90 backdrop-blur-[2px]" />

            <div className="max-w-7xl w-full mx-auto relative z-10" ref={sectionRef}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                    {/* Left Section: Phone Frame */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-start w-full">
                        <div className="relative w-full max-w-[380px] aspect-[19.5/40] rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-[12px] border-white/10 bg-black/20">
                            <Image
                                src={isGif ? "/assets/img/plan-trip.gif" : "/assets/img/plan-trip.webp"}
                                alt="Planning Trip Animation"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right Section: Features Content */}
                    <div className="lg:col-span-7 flex flex-col gap-10 md:gap-14 w-full">
                        <div className="space-y-6">
                            <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
                                Planning Stress-Free Trips!
                            </h3>
                            <div className="h-2 w-28 bg-yellow-400 rounded-full" />
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:gap-8">
                            {features.map((item, index) => (
                                <div
                                    key={index}
                                    className="group flex items-center gap-6 md:gap-8 p-5 md:p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white transition-all duration-500 hover:shadow-2xl cursor-default"
                                >
                                    {/* Icon Container */}
                                    <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full bg-yellow-400 flex items-center justify-center shadow-lg group-hover:bg-[#2453B2] transition-colors duration-500 transform group-hover:rotate-[360deg] shrink-0">
                                        <div className="relative w-10 h-10 md:w-12 md:h-12 text-[#2453B2] group-hover:text-white transition-colors duration-500">
                                            <Image
                                                src={item.img}
                                                alt={item.title}
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                    </div>

                                    {/* Text Info */}
                                    <div className="flex flex-col gap-2">
                                        <h5 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#2453B2] transition-colors duration-300">
                                            {item.title}
                                        </h5>
                                        <p className="text-white/60 group-hover:text-gray-600 transition-colors duration-300 text-sm md:text-base font-medium leading-relaxed max-w-lg">
                                            {item.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GoFeatures;
