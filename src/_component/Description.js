"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from "lucide-react";

const Description = ({ data, heading }) => {
    const [isViewMore, setIsViewMore] = useState(false);

    // Default sample data if none provided
    const content = data || `
        <p class="mb-4">Go4Explore takes pride in curating meticulous tour packages that ensure a thrilling and serene experience. We believe that travelling evolves you, the adventure transforms you and the journey traverses through every sense to form the tapestry of a life well-lived.</p>
        <p class="mb-4">Our community of 200K+ explorers is a testament to the passion we put into every itinerary. Whether you are looking for a weekend getaway to the mountains or a long international retreat, we have handpicked experiences that cater to every kind of traveler.</p>
        <p>With 8 years of on-ground experience, we ensure that every stay, every capture, and every mile you travel with us is filled with joy and safety. Join us as we explore the unexplored corners of India and beyond!</p>
    `;

    return (
        <section className="py-12 px-4 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] transition-all duration-500 hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.08)]">
                    <div className="text-center mb-10 space-y-4">
                        <h4 className="text-3xl md:text-4xl font-extrabold text-[#2453B2] tracking-tight">
                            {heading || "About Go4Explore"}
                        </h4>
                        <div className="h-1.5 w-24 bg-yellow-400 rounded-full mx-auto" />
                    </div>

                    <div className="relative group/content">
                        <div
                            dangerouslySetInnerHTML={{
                                __html: isViewMore ? content : `${content.substring(0, 300)}...`
                            }}
                            className={`prose prose-blue max-w-none text-gray-500 font-medium leading-[1.8] text-center transition-all duration-700 ease-in-out ${!isViewMore ? 'max-h-[150px] overflow-hidden' : 'max-h-[2000px]'}`}
                        ></div>

                        {!isViewMore && (
                            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                        )}
                    </div>

                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={() => setIsViewMore(!isViewMore)}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-gray-50 text-[#2453B2] font-bold text-sm hover:bg-[#2453B2] hover:text-white transition-all shadow-sm active:scale-95 group"
                        >
                            {isViewMore ? (
                                <>
                                    View Less <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                                </>
                            ) : (
                                <>
                                    View More <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Description;
