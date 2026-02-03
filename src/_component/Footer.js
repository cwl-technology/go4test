"use client";

import React, { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MainContext } from "@/_context/MainContext";
import { backpacking_trips, domestic, international, weekend } from '@/_utils/store';
import Popup from "./Popup";
import {
    Phone,
    Mail,
    Instagram,
    Youtube,
    Linkedin,
    MessageSquare,
    Send,
    Menu as MenuIcon
} from "lucide-react";

const FooterLinkGroup = ({ title, links }) => (
    <div className="space-y-6">
        <h4 className="text-[#2453B2] font-extrabold text-lg uppercase tracking-wider">{title}</h4>
        <ul className="space-y-3">
            {links?.map((link, idx) => (
                <li key={idx}>
                    <Link
                        href={link.url || link.href}
                        className="text-gray-500 hover:text-[#2453B2] transition-colors font-medium text-sm md:text-base inline-block"
                    >
                        {link.name || link.label}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

const Footer = () => {
    const { setIsToggleOpen } = useContext(MainContext);
    const [isShow, setIsShow] = useState(false);

    const companyLinks = [
        { label: "About Us", href: "/aboutus" },
        { label: "Contact Us", href: "/contact-us" },
        { label: "Career With Us", href: "/careers" },
        { label: "Our Blogs", href: "/blogs" },
    ];

    const quickLinks = [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-&-condition" },
        { label: "Cancellation & Refund Policy", href: "/Cancellation-and-Refund-Policy" },
        { label: "Sitemap", href: "/sitemap" },
    ];

    return (
        <>
            <footer className="bg-gray-50 pt-20 pb-10 px-4 md:px-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-12 mb-20">
                        {/* Column 1: Company */}
                        <FooterLinkGroup title="Company" links={companyLinks} />

                        {/* Column 2: Weekend & Backpacking */}
                        <div className="space-y-12">
                            <FooterLinkGroup title="Weekend Trips" links={weekend?.slice(0, 5)} />
                            <FooterLinkGroup title="Backpacking" links={backpacking_trips?.slice(0, 5)} />
                        </div>

                        {/* Column 3: International & Domestic */}
                        <div className="space-y-12">
                            <FooterLinkGroup title="International" links={international?.slice(0, 5)} />
                            <FooterLinkGroup title="Domestic" links={domestic?.slice(0, 5)} />
                        </div>

                        {/* Column 4: Presence & Contacts */}
                        <div className="space-y-8">
                            <FooterLinkGroup title="Quick Links" links={quickLinks} />

                            <div className="space-y-6">
                                <h4 className="text-[#2453B2] font-extrabold text-lg uppercase tracking-wider">Our Presence</h4>
                                <div className="space-y-4 text-sm md:text-base text-gray-500 font-medium leading-relaxed">
                                    <p><strong className="text-gray-800">Jaipur:</strong> 14/4, Girdhar Marg, Malviya Nagar, Rajasthan - 302017</p>
                                    <p><strong className="text-gray-800">Noida:</strong> 401, C-23, Sector 63, UP - 201301</p>
                                    <div className="pt-4 space-y-3">
                                        <a href="tel:+919266710039" className="flex items-center gap-2 hover:text-[#2453B2] transition-colors">
                                            <Phone className="w-4 h-4" /> +91-9266710039
                                        </a>
                                        <a href="mailto:contact@go4explore.com" className="flex items-center gap-2 hover:text-[#2453B2] transition-colors">
                                            <Mail className="w-4 h-4" /> contact@go4explore.com
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar: Logos, Copyright, Social */}
                    <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-8">
                        {/* Footer Logo */}
                        <Link href="/" className="relative w-40 h-12">
                            <Image
                                src="/assets/img/footer-logo.webp"
                                alt="Go4Explore"
                                fill
                                className="object-contain"
                            />
                        </Link>

                        {/* Payment & Copyright */}
                        <div className="flex flex-col items-center gap-4 text-center">
                            <div className="relative w-64 h-8 md:w-80 md:h-10">
                                <Image
                                    src="/assets/img/payment.webp"
                                    alt="Payment Methods"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <p className="text-gray-400 text-xs md:text-sm font-medium">
                                &copy; 2017-2025 Go4Explore Community Private Limited. All Rights Reserved.
                            </p>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-3">
                            <a href="https://www.instagram.com/go4explore.community/" className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-[#2453B2] hover:text-white transition-all shadow-sm">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.youtube.com/go4explore" className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-[#2453B2] hover:text-white transition-all shadow-sm">
                                <Youtube className="w-5 h-5" />
                            </a>
                            <a href="https://www.linkedin.com/company/go4explore/" className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-[#2453B2] hover:text-white transition-all shadow-sm">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="https://wa.me/919266710039" className="p-3 rounded-full bg-gray-50 text-gray-600 hover:bg-[#2453B2] hover:text-white transition-all shadow-sm">
                                <MessageSquare className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Sticky Mobile Bottom Navbar */}
            <nav className="fixed bottom-0 md:hidden left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 px-6 py-4 z-50 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.1)]">
                <ul className="flex justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-tighter text-gray-400">
                    <li className="flex-1">
                        <button
                            onClick={() => setIsToggleOpen(true)}
                            className="flex flex-col items-center gap-1.5 w-full hover:text-[#2453B2] transition-colors"
                        >
                            <MenuIcon className="w-5 h-5" />
                            <span>Menu</span>
                        </button>
                    </li>
                    <li className="flex-1">
                        <a href="https://wa.me/919266710039" className="flex flex-col items-center gap-1.5 w-full hover:text-green-500 transition-colors">
                            <MessageSquare className="w-5 h-5" />
                            <span>WhatsApp</span>
                        </a>
                    </li>
                    <li className="flex-1">
                        <button
                            onClick={() => setIsShow(true)}
                            className="flex flex-col items-center gap-1.5 w-full text-[#2453B2]"
                        >
                            <div className="bg-[#2453B2] text-white p-2.5 rounded-2xl shadow-lg -mt-8 mb-0.5 transform -translate-y-2">
                                <Send className="w-5 h-5" />
                            </div>
                            <span>Query</span>
                        </button>
                    </li>
                    <li className="flex-1">
                        <a href="tel:+919266710039" className="flex flex-col items-center gap-1.5 w-full hover:text-[#2453B2] transition-colors">
                            <Phone className="w-5 h-5" />
                            <span>Call</span>
                        </a>
                    </li>
                </ul>
            </nav>

            <Popup isShow={isShow} setIsShow={setIsShow} />
            <div className="h-20 md:hidden" /> {/* Spacer for sticky navbar */}
        </>
    );
};

export default Footer;
