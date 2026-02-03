"use client";

import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import * as Tooltip from "@radix-ui/react-tooltip";
import {
    CalendarDays,
    Globe,
    MapPin,
    Mountain,
    Backpack,
    Briefcase,
    Phone,
    UserCircle2,
    X,
    ChevronRight,
    Menu
} from "lucide-react";

import { MainContext } from "@/_context/MainContext";
import { backpacking_trips, domestic, international, weekend } from "@/_utils/store";
import Popup from "./Popup";

const Header = () => {
    const { isToggleOpen, setIsToggleOpen, saleBar, setSaleBar } = useContext(MainContext);
    const session = useSession();
    const pathName = usePathname();
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isShow, setIsShow] = useState(false);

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
                monthName: monthName?.toLowerCase()
            });
        }

        return months;
    };

    useEffect(() => {
        const slug = pathName?.split("/")[1];
        const timer = setTimeout(() => {
            if (slug !== "go4-py" && slug !== "payment-link" && slug !== "booking-request" && slug !== "booking-details" && slug !== "thankyou-query" && slug !== "thankyou-booking" && slug !== "careers") {
                // setIsShow(true);
            }
        }, 12000);

        return () => clearTimeout(timer);
    }, [pathName]);

    return (
        <div className={`w-full flex flex-col font-sans transition-all duration-300`}>
            {/* Sale Bar */}
            {!saleBar && (
                <div className="bg-[#FFD700] py-2 px-4 relative flex items-center justify-center text-sm font-semibold text-gray-800">
                    <p className="flex items-center gap-2">
                        LIMITED PERIOD OFFER! Grand Travel Sale is LIVE
                        <Link href="/sale" className="flex items-center gap-1 text-blue-700 hover:underline">
                            Book Now <ChevronRight className="w-4 h-4" />
                        </Link>
                    </p>
                    <button
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-full transition-colors"
                        onClick={() => setSaleBar(true)}
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Top Bar */}
            <div className="bg-white px-4 md:px-12 py-3 flex items-center justify-between border-b border-gray-100 sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src="/assets/img/logo.webp"
                            alt="Go4Explore Logo"
                            width={160}
                            height={40}
                            className="w-auto h-8 md:h-10 object-contain"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Top Nav */}
                <div className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-gray-700">
                    <Link href="/aboutus" className="hover:text-blue-600 transition-colors">About Us</Link>
                    <Link href="/blogs" className="hover:text-blue-600 transition-colors">Blogs</Link>
                    <Link href="/careers" className="hover:text-blue-600 transition-colors">Careers</Link>
                    <Link href="/payments" className="hover:text-blue-600 transition-colors">Payments</Link>
                    <Link href="/contact-us" className="hover:text-blue-600 transition-colors">Contact Us</Link>

                    {/* WhatsApp Button */}
                    <a
                        href="tel:+91 9266710039"
                        className="flex items-center gap-2 border border-blue-600 rounded-full px-4 py-1.5 text-blue-600 hover:bg-blue-50 transition-all font-semibold"
                    >
                        <div className="bg-green-500 rounded-full p-0.5">
                            <Phone className="w-3.5 h-3.5 text-white fill-current" />
                        </div>
                        <span>+91 9266710039</span>
                    </a>

                    {/* Vertical Separator */}
                    <div className="h-6 w-[1.5px] bg-gray-300 mx-1"></div>

                    {/* Profile Icon with Tooltip */}
                    <Tooltip.Provider delayDuration={200}>
                        <Tooltip.Root>
                            <Tooltip.Trigger asChild>
                                <Link
                                    href={session?.data?.user?.role === "User" ? "/login" : "/login"}
                                    className="bg-blue-700 p-1.5 rounded-full text-white hover:bg-blue-800 transition-colors shadow-sm active:scale-95"
                                >
                                    <UserCircle2 className="w-5 h-5 fill-current" />
                                </Link>
                            </Tooltip.Trigger>
                            <Tooltip.Portal>
                                <Tooltip.Content
                                    className="bg-gray-900 text-white text-[12px] px-3 py-1.5 rounded-md shadow-lg animate-in fade-in zoom-in duration-200 z-[60]"
                                    sideOffset={5}
                                >
                                    {session?.status === "authenticated" ? "Profile" : "Login / Register"}
                                    <Tooltip.Arrow className="fill-gray-900" />
                                </Tooltip.Content>
                            </Tooltip.Portal>
                        </Tooltip.Root>
                    </Tooltip.Provider>
                </div>

                {/* Mobile Nav Toggle */}
                <button
                    className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setIsToggleOpen(!isToggleOpen)}
                >
                    {isToggleOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Main Navigation Bar (Blue Bar) - Desktop only */}
            <div className="hidden lg:block bg-[#2453B2] px-4 md:px-12 py-2">
                <NavigationMenu.Root className="relative z-10 flex w-full justify-center">
                    <NavigationMenu.List className="flex items-center gap-8 text-[13px] font-semibold text-white uppercase tracking-wider">

                        {/* Upcoming Group Trips */}
                        <NavigationMenu.Item>
                            <NavigationMenu.Trigger className="group flex items-center gap-2 hover:text-blue-200 transition-colors focus:outline-none py-2">
                                <CalendarDays className="w-4 h-4 text-yellow-400" />
                                <span>Upcoming Group Trips</span>
                            </NavigationMenu.Trigger>
                            <NavigationMenu.Content className="absolute top-full left-0 mt-2 min-w-[220px] bg-white rounded-lg shadow-xl py-2 text-gray-800 animate-in fade-in zoom-in duration-200">
                                <ul className="flex flex-col">
                                    {getUpcomingMonths()?.map((month, ind) => (
                                        <li key={ind}>
                                            <NavigationMenu.Link asChild>
                                                <Link
                                                    href={`/upcoming-trips/${month.monthName}`}
                                                    className="block px-6 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors capitalize font-medium text-[14px]"
                                                >
                                                    {month.name}
                                                </Link>
                                            </NavigationMenu.Link>
                                        </li>
                                    ))}
                                    <li className="border-t border-gray-100 mt-1">
                                        <NavigationMenu.Link asChild>
                                            <Link href="/upcoming-trips" className="block px-6 py-3 text-blue-600 hover:bg-blue-50 font-bold text-[14px] uppercase text-center">
                                                View More
                                            </Link>
                                        </NavigationMenu.Link>
                                    </li>
                                </ul>
                            </NavigationMenu.Content>
                        </NavigationMenu.Item>

                        {/* International Trips */}
                        <NavigationMenu.Item>
                            <NavigationMenu.Trigger className="group flex items-center gap-2 hover:text-blue-200 transition-colors focus:outline-none py-2">
                                <Globe className="w-4 h-4 text-yellow-400" />
                                <span>International Trips</span>
                            </NavigationMenu.Trigger>
                            <NavigationMenu.Content className="absolute top-full left-0 mt-2 min-w-[220px] bg-white rounded-lg shadow-xl py-2 text-gray-800 animate-in fade-in zoom-in duration-200">
                                <ul className="flex flex-col">
                                    {international?.slice(0, 6).map((ele, ind) => (
                                        <li key={ind}>
                                            <NavigationMenu.Link asChild>
                                                <Link href={ele.url} className="block px-6 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-[14px]">
                                                    {ele.name}
                                                </Link>
                                            </NavigationMenu.Link>
                                        </li>
                                    ))}
                                    <li className="border-t border-gray-100 mt-1">
                                        <NavigationMenu.Link asChild>
                                            <Link href="/trips-category/international-trips" className="block px-6 py-3 text-blue-600 hover:bg-blue-50 font-bold text-[14px] uppercase text-center">
                                                View More
                                            </Link>
                                        </NavigationMenu.Link>
                                    </li>
                                </ul>
                            </NavigationMenu.Content>
                        </NavigationMenu.Item>

                        {/* Domestic Trips */}
                        <NavigationMenu.Item>
                            <NavigationMenu.Trigger className="group flex items-center gap-2 hover:text-blue-200 transition-colors focus:outline-none py-2">
                                <MapPin className="w-4 h-4 text-yellow-400" />
                                <span>Domestic Trips</span>
                            </NavigationMenu.Trigger>
                            <NavigationMenu.Content className="absolute top-full left-0 mt-2 min-w-[220px] bg-white rounded-lg shadow-xl py-2 text-gray-800 animate-in fade-in zoom-in duration-200">
                                <ul className="flex flex-col">
                                    {domestic?.slice(0, 6).map((ele, ind) => (
                                        <li key={ind}>
                                            <NavigationMenu.Link asChild>
                                                <Link href={ele.url} className="block px-6 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-[14px]">
                                                    {ele.name}
                                                </Link>
                                            </NavigationMenu.Link>
                                        </li>
                                    ))}
                                    <li className="border-t border-gray-100 mt-1">
                                        <NavigationMenu.Link asChild>
                                            <Link href="/trips-category/domestic-trips" className="block px-6 py-3 text-blue-600 hover:bg-blue-50 font-bold text-[14px] uppercase text-center">
                                                View More
                                            </Link>
                                        </NavigationMenu.Link>
                                    </li>
                                </ul>
                            </NavigationMenu.Content>
                        </NavigationMenu.Item>

                        {/* Weekend Trips */}
                        <NavigationMenu.Item>
                            <NavigationMenu.Trigger className="group flex items-center gap-2 hover:text-blue-200 transition-colors focus:outline-none py-2">
                                <Mountain className="w-4 h-4 text-yellow-400" />
                                <span>Weekend Trips</span>
                            </NavigationMenu.Trigger>
                            <NavigationMenu.Content className="absolute top-full left-0 mt-2 min-w-[220px] bg-white rounded-lg shadow-xl py-2 text-gray-800 animate-in fade-in zoom-in duration-200">
                                <ul className="flex flex-col">
                                    {weekend?.slice(0, 6).map((ele, ind) => (
                                        <li key={ind}>
                                            <NavigationMenu.Link asChild>
                                                <Link href={ele.url} className="block px-6 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-[14px]">
                                                    {ele.name}
                                                </Link>
                                            </NavigationMenu.Link>
                                        </li>
                                    ))}
                                    <li className="border-t border-gray-100 mt-1">
                                        <NavigationMenu.Link asChild>
                                            <Link href="/trips-category/weekend-trips" className="block px-6 py-3 text-blue-600 hover:bg-blue-50 font-bold text-[14px] uppercase text-center">
                                                View More
                                            </Link>
                                        </NavigationMenu.Link>
                                    </li>
                                </ul>
                            </NavigationMenu.Content>
                        </NavigationMenu.Item>

                        {/* Backpacking Trips */}
                        <NavigationMenu.Item>
                            <NavigationMenu.Trigger className="group flex items-center gap-2 hover:text-blue-200 transition-colors focus:outline-none py-2">
                                <Backpack className="w-4 h-4 text-yellow-400" />
                                <span>Backpacking Trips</span>
                            </NavigationMenu.Trigger>
                            <NavigationMenu.Content className="absolute top-full left-0 mt-2 min-w-[220px] bg-white rounded-lg shadow-xl py-2 text-gray-800 animate-in fade-in zoom-in duration-200">
                                <ul className="flex flex-col">
                                    {backpacking_trips?.slice(0, 6).map((ele, ind) => (
                                        <li key={ind}>
                                            <NavigationMenu.Link asChild>
                                                <Link href={ele.url} className="block px-6 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-[14px]">
                                                    {ele.name}
                                                </Link>
                                            </NavigationMenu.Link>
                                        </li>
                                    ))}
                                    <li className="border-t border-gray-100 mt-1">
                                        <NavigationMenu.Link asChild>
                                            <Link href="/trips-category/backpacking-trips" className="block px-6 py-3 text-blue-600 hover:bg-blue-50 font-bold text-[14px] uppercase text-center">
                                                View More
                                            </Link>
                                        </NavigationMenu.Link>
                                    </li>
                                </ul>
                            </NavigationMenu.Content>
                        </NavigationMenu.Item>

                        <NavigationMenu.Item>
                            <Link href="/corporate-tours" className="flex items-center gap-2 hover:text-blue-200 transition-colors py-2">
                                <Briefcase className="w-4 h-4 text-yellow-400" />
                                <span>Corporate Tours</span>
                            </Link>
                        </NavigationMenu.Item>

                    </NavigationMenu.List>
                </NavigationMenu.Root>
            </div>

            {/* Mobile Menu Overlay */}
            {isToggleOpen && (
                <div className="lg:hidden fixed inset-0 z-[100] bg-white overflow-y-auto pt-4 px-6 flex flex-col animate-in slide-in-from-right duration-300">
                    <div className="flex items-center justify-between mb-8">
                        <Link href="/" onClick={() => setIsToggleOpen(false)}>
                            <Image
                                src="/assets/img/logo.webp"
                                alt="Go4Explore Logo"
                                width={140}
                                height={35}
                                className="w-auto h-7 object-contain"
                            />
                        </Link>
                        <button onClick={() => setIsToggleOpen(false)} className="p-2">
                            <X className="w-8 h-8 text-gray-800" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h4 className="text-gray-400 uppercase text-xs font-bold tracking-widest">Categories</h4>

                        <CategoryMobileItem
                            title="Upcoming Group Trips"
                            icon={<CalendarDays className="w-10 h-10 p-2 bg-blue-50 rounded-lg text-blue-600" />}
                            items={getUpcomingMonths()?.map(m => ({ name: m.name, url: `/upcoming-trips/${m.monthName}` }))}
                            onClose={() => setIsToggleOpen(false)}
                        />

                        <CategoryMobileItem
                            title="International Trips"
                            icon={<Globe className="w-10 h-10 p-2 bg-blue-50 rounded-lg text-blue-600" />}
                            items={international?.slice(0, 5).map(m => ({ name: m.name, url: m.url }))}
                            viewMoreUrl="/trips-category/international-trips"
                            onClose={() => setIsToggleOpen(false)}
                        />

                        <CategoryMobileItem
                            title="Domestic Trips"
                            icon={<MapPin className="w-10 h-10 p-2 bg-blue-50 rounded-lg text-blue-600" />}
                            items={domestic?.slice(0, 5).map(m => ({ name: m.name, url: m.url }))}
                            viewMoreUrl="/trips-category/domestic-trips"
                            onClose={() => setIsToggleOpen(false)}
                        />

                        <h4 className="text-gray-400 uppercase text-xs font-bold tracking-widest mt-4">More</h4>
                        <div className="flex flex-col gap-4 text-lg font-semibold text-gray-700">
                            <Link href="/aboutus" onClick={() => setIsToggleOpen(false)}>About Us</Link>
                            <Link href="/blogs" onClick={() => setIsToggleOpen(false)}>Blogs</Link>
                            <Link href="/careers" onClick={() => setIsToggleOpen(false)}>Careers</Link>
                            <Link href="/payments" onClick={() => setIsToggleOpen(false)}>Payments</Link>
                            <Link href="/contact-us" onClick={() => setIsToggleOpen(false)}>Contact Us</Link>
                        </div>

                        <div className="mt-8 mb-12 flex flex-col gap-4">
                            <a href="tel:+91 9266710039" className="flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-xl font-bold">
                                <Phone className="w-5 h-5 fill-current" /> +91 9266710039
                            </a>
                            <Link
                                href="/login"
                                onClick={() => setIsToggleOpen(false)}
                                className="flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-bold"
                            >
                                <UserCircle2 className="w-5 h-5" /> Login / Register
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            <Popup isShow={isShow} setIsShow={setIsShow} />
        </div>
    );
};

const CategoryMobileItem = ({ title, icon, items, viewMoreUrl, onClose }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-50 pb-4">
            <button
                className="w-full flex items-center justify-between py-2 text-left"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-4">
                    {icon}
                    <span className="font-bold text-gray-800 text-lg">{title}</span>
                </div>
                <ChevronRight className={`w-6 h-6 text-gray-400 transition-transform ${isOpen ? "rotate-90" : ""}`} />
            </button>

            {isOpen && (
                <div className="pl-14 pt-2 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
                    {items?.map((item, id) => (
                        <Link key={id} href={item.url} onClick={onClose} className="text-gray-600 font-medium">
                            {item.name}
                        </Link>
                    ))}
                    {viewMoreUrl && (
                        <Link href={viewMoreUrl} onClick={onClose} className="text-blue-600 font-bold uppercase text-sm">
                            View More
                        </Link>
                    )}
                </div>
            )}
        </div>
    );
};

export default Header;
