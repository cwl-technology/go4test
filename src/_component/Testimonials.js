"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { MapPin } from "lucide-react";
import "swiper/css";

const TestimonialCard = ({ letter, name, booking, review }) => (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 flex flex-col gap-4 group">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[#2453B2] font-bold text-xl group-hover:bg-[#2453B2] group-hover:text-white transition-colors duration-300">
                {letter}
            </div>
            <div className="flex flex-col">
                <h5 className="font-bold text-gray-800 text-lg group-hover:text-[#2453B2] transition-colors">{name}</h5>
                <p className="text-sm text-gray-500 font-medium">{booking}</p>
            </div>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed italic">
            "{review}"
        </p>
    </div>
);

const ImageCard = ({ src, location, isTall = false }) => (
    <div className={`relative w-full rounded-[2.5rem] overflow-hidden group shadow-lg ${isTall ? 'h-[350px] md:h-[400px]' : 'h-[220px] md:h-[260px]'}`}>
        <Image
            src={src}
            alt={location}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-6 left-6 flex items-center gap-2 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <MapPin className="w-4 h-4 fill-white text-white" />
            <span className="font-bold text-sm tracking-wide">{location}</span>
        </div>
    </div>
);

const Testimonials = () => {
    return (
        <section className="py-24 bg-gray-50/50 overflow-hidden">
            <div className="container mx-auto px-4 md:px-12">
                <div className="text-center mb-16 space-y-4">
                    <h4 className="text-4xl md:text-5xl font-extrabold text-[#2453B2] tracking-tight">
                        Happy Faces & Stories
                    </h4>
                    <div className="h-1.5 w-32 bg-yellow-400 rounded-full mx-auto" />
                </div>

                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    speed={28000}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                    }}
                    allowTouchMove={true}
                    // className="!overflow-visible"
                >
                    {[1, 2, 3].map((slide) => (
                        <SwiperSlide key={slide}>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {/* Column 1 */}
                                <div className="flex flex-col gap-6">
                                    <TestimonialCard
                                        letter="U"
                                        name="Ujjawal Sharma"
                                        booking="Booked: Chopta-Tungnath-Deoriatal"
                                        review="Never have I chosen a group travel option. I had never been on group trip with so many other people before. It was a wonderful and lifetime experience. If I had..."
                                    />
                                    <ImageCard src="/assets/img/testimonial/2.webp" location="Kazakhstan" isTall={true} />
                                    <TestimonialCard
                                        letter="L"
                                        name="Lovena Singhani"
                                        booking="Booked: Manali Sissu"
                                        review="I had a wonderful experience during my weekend Manali-Sissu trip. Food, accommodation and travel throughout the journey was great. The trip ..."
                                    />
                                </div>

                                {/* Column 2 */}
                                <div className="flex flex-col gap-6 lg:mt-12">
                                    <ImageCard src="/assets/img/testimonial/1.webp" location="Andaman" />
                                    <TestimonialCard
                                        letter="D"
                                        name="Dhruv Bajpai"
                                        booking="Booked: Spiti Valley Circuit"
                                        review="Hi! I went with go4explore on their weekend getaway trip to Tirthan valley in the 1st week of May and I'll be understating this when I say that..."
                                    />
                                    <ImageCard src="/assets/img/testimonial/3.webp" location="Kedarkantha" />
                                </div>

                                {/* Column 3 */}
                                <div className="flex flex-col gap-6">
                                    <TestimonialCard
                                        letter="T"
                                        name="T G Narayanan"
                                        booking="Booked: Kasol Kheerganga Trek"
                                        review="The Kasol-Kheerganga trek by Go4Explore was conducted exceptionally well. Special thanks to our team leader Nikhil Sharma..."
                                    />
                                    <ImageCard src="/assets/img/testimonial/4.webp" location="Kedarnath" isTall={true} />
                                    <TestimonialCard
                                        letter="R"
                                        name="Rohit Sharma"
                                        booking="Booked: Mcleodganj & Triund"
                                        review="It was an amazing experience with go4explore.... I am really grateful that I got such a knowledgeable & supportive trek leader..."
                                    />
                                </div>

                                {/* Column 4 */}
                                <div className="flex flex-col gap-6 lg:mt-12">
                                    <ImageCard src="/assets/img/testimonial/5.webp" location="Kerala" />
                                    <TestimonialCard
                                        letter="H"
                                        name="Hemanth"
                                        booking="Booked: Bhutan Backpacking"
                                        review="Our trip to Bhutan was great! Our guide huangin and our driver Mr Jemun were super nice, knowledgeable and accommodating and..."
                                    />
                                    <ImageCard src="/assets/img/testimonial/6.webp" location="Ladakh" />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Testimonials;
