"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    name: "Ama O.",
    country: "Ghana → Canada",
    text: "I never thought studying abroad could be this smooth. This platform helped me apply to 5 universities with expert guidance!",
    img: "/img/testimonials/ama.jpg",
  },
  {
    name: "David K.",
    country: "Kenya → UK",
    text: "From application to admission, they were with me every step. Now I’m studying my dream course in London!",
    img: "/img/testimonials/david.jpg",
  },
  {
    name: "Sarah M.",
    country: "Nigeria → USA",
    text: "The team provided amazing support and helped me secure a scholarship. I recommend them to every student!",
    img: "/img/testimonials/sarah.jpg",
  },
];

export default function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-gradient-to-b from-blue-50 to-white py-16 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          💬 Student Success Stories
        </h2>

        {/* Slider Container */}
        <div className="relative h-[400px] md:h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col md:flex-row items-center justify-center px-6"
            >
              {/* ✅ Image */}
              <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-10">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-xl border-4 border-blue-500">
                  <Image
                    src={testimonials[index].img}
                    alt={testimonials[index].name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>

              {/* ✅ Text */}
              <div className="max-w-lg">
                <p className="text-lg md:text-xl text-gray-700 italic mb-6">
                  “{testimonials[index].text}”
                </p>
                <h4 className="font-semibold text-blue-600 text-xl">
                  {testimonials[index].name}
                </h4>
                <span className="text-gray-500">{testimonials[index].country}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
