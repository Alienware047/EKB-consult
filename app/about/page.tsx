"use client";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* ✅ Hero Section */}
      <section className="relative w-full bg-gradient-to-b from-blue-50 to-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            About <span className="text-blue-600">Us</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Helping students achieve their dreams of studying abroad with 
            trusted guidance, simplified applications, and unmatched support.
          </p>
        </div>
      </section>

      {/* ✅ Mission & Vision */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Image
            src="/images/about-hero.jpg"
            alt="About"
            width={600}
            height={400}
            className="rounded-xl shadow-lg object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900">
            Our Mission
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            We believe that education has the power to transform lives. 
            Our mission is to simplify the process of applying to 
            international universities while providing personalized guidance 
            to every student.
          </p>
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">
            Our Vision
          </h3>
          <p className="text-lg text-gray-600">
            To become the most trusted platform for students seeking 
            global education opportunities, empowering them to thrive 
            academically and professionally.
          </p>
        </div>
      </section>

      {/* ✅ Key Stats */}
      <section className="bg-blue-50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-gray-900">
            By the Numbers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { value: "100+", label: "Partner Universities" },
              { value: "500+", label: "Successful Applications" },
              { value: "30+", label: "Countries Covered" },
              { value: "98%", label: "Student Satisfaction" },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-4xl md:text-5xl font-bold text-blue-600">
                  {item.value}
                </span>
                <p className="text-gray-700 mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Team / Partners */}
      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-gray-900">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {[
            { name: "Petra Owusu", role: "Founder & CEO", img: "/images/team1.jpg" },
            { name: "John Doe", role: "Admissions Lead", img: "/images/team2.jpg" },
            { name: "Sarah Lee", role: "Student Advisor", img: "/images/team3.jpg" },
          ].map((member, idx) => (
            <div key={idx} className="group">
              <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-md">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="mt-6 text-xl font-semibold text-gray-800">
                {member.name}
              </h4>
              <p className="text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Call-to-Action */}
      <section className="bg-blue-600 py-16 md:py-20 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-lg mb-8">
          Let’s make your dream university application a reality.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-full shadow-md hover:bg-gray-100 transition-all"
        >
          Apply Now
        </a>
      </section>
    </main>
  );
}
