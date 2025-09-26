"use client";
import Image from "next/image";

export default function ServicesPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* ✅ Hero Section */}
      <section className="relative w-full bg-gradient-to-b from-blue-50 to-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Our <span className="text-blue-600">Services</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive support to make your international university
            application smooth, successful, and stress-free.
          </p>
        </div>
      </section>

      {/* ✅ Services Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-semibold text-center text-gray-900 mb-14">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              title: "University Applications",
              desc: "Personalized guidance to choose the right program and submit strong applications to top global universities.",
              img: "/images/service-apply.jpg",
            },
            {
              title: "Scholarship Assistance",
              desc: "Expert help finding scholarships and crafting winning applications to reduce tuition costs.",
              img: "/images/service-scholarship.jpg",
            },
            {
              title: "Visa & Travel Support",
              desc: "Step-by-step visa guidance, document preparation, and travel planning for a seamless journey.",
              img: "/images/service-visa.jpg",
            },
            {
              title: "Personal Counseling",
              desc: "One-on-one counseling to match your academic goals and career ambitions with the right destination.",
              img: "/images/service-counsel.jpg",
            },
            {
              title: "Document Review",
              desc: "Professional review of transcripts, recommendation letters, and personal statements to ensure excellence.",
              img: "/images/service-docs.jpg",
            },
            {
              title: "Pre-Departure Orientation",
              desc: "Essential tips and cultural guidance to help you confidently transition to studying abroad.",
              img: "/images/service-orientation.jpg",
            },
          ].map((service, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all group"
            >
              <div className="relative w-full h-56">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Process Section */}
      <section className="bg-blue-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">
            Our Simple Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {[
              {
                step: "1",
                title: "Free Consultation",
                desc: "Tell us about your goals and we’ll guide you to the right universities and programs.",
              },
              {
                step: "2",
                title: "Application Prep",
                desc: "We help with documents, deadlines, and essays to ensure a strong application.",
              },
              {
                step: "3",
                title: "Visa Support",
                desc: "Get full guidance to secure your student visa and prepare for travel.",
              },
              {
                step: "4",
                title: "Arrival & Beyond",
                desc: "Pre-departure advice and ongoing support after you reach your destination.",
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition">
                <span className="text-4xl font-extrabold text-blue-600">
                  {item.step}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Call to Action */}
      <section className="py-20 md:py-24 text-center bg-blue-600 text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Start Your Application?
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Let our expert team guide you from application to arrival.
          Your global education journey begins here.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-full shadow-md hover:bg-gray-100 transition-all"
        >
          Get Started Today
        </a>
      </section>
    </main>
  );
}
