import Header from "@/_component/Header";
import TrendingDestinations from "@/_component/TrendingDestinations";
import Categories from "@/_component/Categories";
import InternationalGetaways from "@/_component/InternationalGetaways";
import DomesticEscapes from "@/_component/DomesticEscapes";
import UpcomingTrips from "@/_component/UpcomingTrips";
import OnNews from "@/_component/OnNews";
import Deals from "@/_component/Deals";
import GoFeatures from "@/_component/GoFeatures";
import Wanderlust from "@/_component/Wanderlust";
import Testimonials from "@/_component/Testimonials";
import WhyChooseUs from "@/_component/WhyChooseUs";
import Description from "@/_component/Description";
import Footer from "@/_component/Footer";
import { Search, CheckCircle2, ChevronDown } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { homeFaqData, internationalGetaways, domesticTrips, HomePageDeal } from "@/_utils/store";
import { cloudFrontUrl } from "@/_utils/api";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Header />
      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="relative w-full h-[85vh] overflow-hidden lg:px-12 md:px-8 px-4 py-4">
          <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl">
            {/* Background Video */}
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              {/* <source src="/assets/img/hero.mp4" type="video/mp4" /> */}
              <source src={`${cloudFrontUrl}/assets/images/hero.mp4`} type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-6">
              <div className="max-w-4xl w-full flex flex-col items-center gap-6">
                {/* Hero Text */}
                <p className="text-white text-lg md:text-2xl font-medium tracking-wide drop-shadow-lg">
                  Spreading <span className="text-[#F9D005]">Happiness</span> & Crafting <span className="text-[#F9D005]">Stories</span>
                </p>
                <h1 className="text-white text-4xl md:text-7xl font-bold tracking-tight mb-8 drop-shadow-xl flex items-center gap-4">
                  Across Globe <span className="text-3xl md:text-6xl">🌍</span>
                </h1>

                {/* Search Bar */}
                <div className="relative w-full max-w-2xl group">
                  <input
                    type="text"
                    placeholder="Pick Best Suitable Packages, Destinations & More For You"
                    className="w-full bg-white/95 backdrop-blur-sm px-8 py-4 md:py-5 rounded-full text-gray-800 text-[14px] md:text-[16px] outline-none shadow-xl transition-all focus:ring-4 focus:ring-blue-500/20 pr-16"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-black text-white p-2.5 md:p-3 rounded-full hover:bg-gray-800 transition-colors shadow-lg">
                    <Search className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                </div>

                {/* Badges */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-white font-semibold text-[12px] md:text-[14px]">
                  <div className="flex items-center gap-2 drop-shadow-md">
                    <CheckCircle2 className="w-4 h-4 text-[#F9D005]" />
                    <span>500+ Destinations</span>
                  </div>
                  <div className="hidden md:block h-4 w-[1px] bg-white/40"></div>
                  <div className="flex items-center gap-2 drop-shadow-md">
                    <CheckCircle2 className="w-4 h-4 text-[#F9D005]" />
                    <span>Seamless Booking</span>
                  </div>
                  <div className="hidden md:block h-4 w-[1px] bg-white/40"></div>
                  <div className="flex items-center gap-2 drop-shadow-md">
                    <CheckCircle2 className="w-4 h-4 text-[#F9D005]" />
                    <span>8+ Years Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrendingDestinations />
        <Categories />
        <InternationalGetaways data={internationalGetaways} />
        <DomesticEscapes data={domesticTrips} />
        <UpcomingTrips />
        <OnNews />
        <Deals data={HomePageDeal} />
        <GoFeatures />
        <Wanderlust />
        <Testimonials />
        <WhyChooseUs />
        <Description />
     

        {/* FAQ Section with Radix Accordion */}
        <section className="py-24 px-4 md:px-12 max-w-4xl mx-auto container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Everything you need to know about your next adventure with Go4Explore.</p>
          </div>

          <Accordion.Root type="single" collapsible className="space-y-4">
            {homeFaqData.map((faq, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="border border-gray-100 rounded-2xl bg-white shadow-sm overflow-hidden transition-all hover:shadow-md"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-gray-800 hover:text-blue-600 transition-colors group">
                    <span>{faq.title}</span>
                    <ChevronDown className="w-5 h-5 text-gray-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-6 pb-5 text-gray-600 text-[15px] leading-relaxed animate-in slide-in-from-top-2 duration-300">
                  {faq.description}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </section>

           <Footer />

      </main>
    </div>
  );
}
