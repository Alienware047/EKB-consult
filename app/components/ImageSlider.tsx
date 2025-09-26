"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const slides = [
  {
    src: "/img/african-student-female-posed-with-backpack-school-items-yard-university-against-flags-different-countries.jpg",
    heading: "Your Global Future Starts Here",
    subtext:
      "Apply to top universities around the world with expert guidance.",
  },
  {
    src: "/img/college-students-different-ethnicities-cramming.jpg",
    heading: "Opportunities Without Borders",
    subtext:
      "Join a vibrant international community and achieve your academic dreams.",
  },
  {
    src: "/img/portrait-young-woman-with-laptop-hands-outside-school.jpg",
    heading: "From Application to Admission",
    subtext:
      "Personalized support for every step of your study abroad journey.",
  },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 7 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] md:h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.src}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
          />

          {/* Animated Text Overlay */}
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-4">
            <h2
              className={`text-3xl md:text-5xl font-bold mb-4 transform transition-all duration-700 ${
                current === index
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {slide.heading}
            </h2>
            <p
              className={`text-lg md:text-xl max-w-2xl transform transition-all duration-700 delay-200 ${
                current === index
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {slide.subtext}
            </p>
          </div>
        </div>
      ))}

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index ? "bg-white scale-125" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
