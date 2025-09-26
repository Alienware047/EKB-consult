"use client";
import Link from "next/link";
import Image from "next/image";

export default function TopDestinations() {
  const universities = [
    {
      name: "Harvard University",
      country: "USA",
      image: "/images/harvard.jpg",
      status: "Open",
    },
    {
      name: "University of Oxford",
      country: "UK",
      image: "/images/oxford.jpg",
      status: "Open",
    },
    {
      name: "University of Toronto",
      country: "Canada",
      image: "/images/toronto.jpg",
      status: "Open",
    },
    {
      name: "University of Melbourne",
      country: "Australia",
      image: "/images/melbourne.jpg",
      status: "Open",
    },
  ];

  return (
    <section className="relative w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Title */}
        <h3 className="text-4xl md:text-5xl font-light text-black">
          Top <span className="text-blue-500 font-normal">Universities</span>
        </h3>

        {/* Divider */}
        <div className="mx-auto mt-4 h-[2px] w-20 bg-blue-500/40"></div>

        {/* Subtext */}
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Explore our top available University Applications voted by more than{" "}
          <span className="font-semibold">100+</span> customers around the
          world.
        </p>

        {/* Open Universities Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {universities.map((uni, index) => (
            <div
              key={index}
              className="group rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md
                         transition-all duration-300 overflow-hidden"
            >
              <div className="relative w-full h-48">
                <Image
                  src={uni.image}
                  alt={uni.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                  {uni.status}
                </span>
              </div>
              <div className="p-5 text-left">
                <h4 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {uni.name}
                </h4>
                <p className="text-gray-500 text-sm mt-1">{uni.country}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-12">
          <Link
            href="/destinations"
            className="inline-flex items-center border border-gray-400 px-6 py-3 rounded-full
                       text-gray-700 hover:text-blue-600 hover:border-blue-500
                       transition-colors duration-300 group"
          >
            All Universities
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="ml-2 w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25L21 12l-3.75 3.75M21 12H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
