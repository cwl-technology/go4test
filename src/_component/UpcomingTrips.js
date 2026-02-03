"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import * as Tooltip from "@radix-ui/react-tooltip";
import { Phone, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import api from "@/_utils/api";
import Popup from "./Popup";

import "swiper/css";
import "swiper/css/navigation";

const UpcomingTrips = () => {
    const [upcomingTrips, setUpcomingTrips] = useState([]);
    const [monthValue, setMonthValue] = useState(new Date().getMonth() + 1);
    const [isShow, setIsShow] = useState(false);
    const [selectedPackageSlug, setSelectedPackageSlug] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const getUpcomingMonths = () => {
        const now = new Date();
        const currentMonthIndex = now.getMonth();
        const currentYear = now.getFullYear();
        const months = [];

        for (let i = 0; i < 6; i++) {
            const monthIndex = (currentMonthIndex + i) % 12;
            const yearOffset = Math.floor((currentMonthIndex + i) / 12);
            const date = new Date(currentYear + yearOffset, monthIndex, 1);
            const monthName = date.toLocaleString("default", { month: "long" });
            const monthValue = date.getMonth() + 1;
            const year = date.getFullYear();

            months.push({
                name: `${monthName} ${year}`,
                value: monthValue,
            });
        }
        return months;
    };

    const priceFormat = (price) => {
        return price?.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        });
    };

    const handleClickOnPackage = (slug) => {
        setIsShow(true);
        setSelectedPackageSlug(slug);
    };

    const getPackageDataByMonth = async () => {
        setIsLoading(true);
        try {
            const res = await api.post("/package/getUpcomingTrips", { month: monthValue, type: 1 });
            if (res.data.status === 1) {
                setUpcomingTrips(res.data.data);
            }
        } catch (err) {
            console.error("Error fetching upcoming trips:", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (monthValue) {
            getPackageDataByMonth();
        }
    }, [monthValue]);

    return (
        <section className="py-16 md:px-12 px-4 bg-white container mx-auto">
            <div className="max-w-7xl mx-auto">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
                    <div className="flex flex-col gap-6 w-full lg:w-3/4">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#2453B2]">Upcoming Trips</h2>
                            <p className="text-gray-500 font-medium">Discover your next adventure from our seasonally curated trips.</p>
                        </div>

                        {/* Month Selector */}
                        <div className="flex overflow-x-auto pb-2 -mx-2 px-2 gap-3 no-scrollbar">
                            {getUpcomingMonths().map((month, i) => (
                                <button
                                    key={i}
                                    onClick={() => setMonthValue(month.value)}
                                    className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 shadow-sm border ${monthValue === month.value
                                            ? "bg-[#2453B2] text-white border-[#2453B2] shadow-[#2453B2]/20"
                                            : "bg-white text-gray-600 border-gray-100 hover:border-blue-200 hover:bg-blue-50"
                                        }`}
                                >
                                    {month.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Link
                        href={`/upcoming-trips`}
                        className="flex items-center gap-2 text-[#2453B2] font-bold hover:gap-3 transition-all group"
                    >
                        View More <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {upcomingTrips?.map((deal, index) => (
                        <TripCard key={deal?._id || index} deal={deal} onCall={handleClickOnPackage} priceFormat={priceFormat} />
                    ))}
                </div>

                {/* Mobile Swiper Layout */}
                <div className="md:hidden">
                    <Swiper
                        spaceBetween={15}
                        slidesPerView={1.2}
                        className="!pb-8"
                    >
                        {upcomingTrips?.map((deal, index) => (
                            <SwiperSlide key={deal?._id || index}>
                                <TripCard deal={deal} onCall={handleClickOnPackage} priceFormat={priceFormat} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {upcomingTrips?.length === 0 && !isLoading && (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <p className="text-lg font-medium">No trips scheduled for this month yet.</p>
                    </div>
                )}
            </div>

            <Popup
                isShow={isShow}
                setIsShow={setIsShow}
                selectedPackageSlug={selectedPackageSlug}
            />
        </section>
    );
};

const TripCard = ({ deal, onCall, priceFormat }) => {
    return (
        <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            {/* Image Section */}
            <Link href={`/trips/${deal?.packageSlug}`} className="relative block aspect-[4/3] overflow-hidden">
                <Image
                    src={deal?.packageImage}
                    alt={deal?.packageName}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2 scale-90 origin-top-left">
                    {deal?.discount > 0 && deal?.price > 0 && (
                        <span className="bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
                            ₹{Math.max(deal.price - deal.discount, 0)} OFF
                        </span>
                    )}
                    <span className="bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                        {deal?.duration}
                    </span>
                </div>
            </Link>

            {/* Content Section */}
            <div className="p-5 flex flex-col gap-4">
                <h5 className="font-bold text-gray-800 line-clamp-1 group-hover:text-[#2453B2] transition-colors">
                    {deal?.packageName}
                </h5>

                <div className="flex items-end justify-between gap-2">
                    {(!deal.discount && !deal.price) ? (
                        <p className="text-[#2453B2] font-bold text-sm">Customization Available</p>
                    ) : (
                        <div className="flex flex-col">
                            <div className="flex items-baseline gap-2">
                                <span className="text-xl font-black text-[#2453B2]">
                                    {priceFormat(deal.discount || deal.price)}
                                </span>
                                {(deal.discount && deal.price && deal.price !== deal.discount) && (
                                    <span className="text-sm text-gray-400 line-through font-medium">
                                        {priceFormat(deal.price)}
                                    </span>
                                )}
                            </div>
                            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Per Person</span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <Tooltip.Provider delayDuration={200}>
                            <Tooltip.Root>
                                <Tooltip.Trigger asChild>
                                    <button
                                        onClick={() => onCall(deal?.packageSlug)}
                                        className="p-2.5 rounded-xl bg-blue-50 text-[#2453B2] hover:bg-[#2453B2] hover:text-white transition-all active:scale-95"
                                    >
                                        <Phone className="w-5 h-5 fill-current" />
                                    </button>
                                </Tooltip.Trigger>
                                <Tooltip.Portal>
                                    <Tooltip.Content className="bg-gray-900 text-white text-[12px] px-3 py-1.5 rounded-md shadow-lg z-[60]" sideOffset={5}>
                                        Inquire Now
                                        <Tooltip.Arrow className="fill-gray-900" />
                                    </Tooltip.Content>
                                </Tooltip.Portal>
                            </Tooltip.Root>
                        </Tooltip.Provider>

                        <Link
                            href={`/trips/${deal?.packageSlug}`}
                            className="text-[12px] font-bold text-[#2453B2] hover:underline whitespace-nowrap"
                        >
                            Details
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpcomingTrips;
