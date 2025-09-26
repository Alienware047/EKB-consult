"use client";
import { useState } from "react";
import { FaWhatsapp, FaEnvelope, FaPhone } from "react-icons/fa";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // 🔗 Contact Info
  const companyEmail = "study@globalassist.com";
  const companyPhone = "+233501234567";
  const whatsappNumber = "+233501234567";

  const whatsappMessage = encodeURIComponent(
    "Hello! I'm interested in applying for international universities. Please assist me."
  );
  const emailSubject = encodeURIComponent("Assistance with University Application");
  const emailBody = encodeURIComponent(
    "Hi Global Assist Team,\n\nI’d like to learn more about applying to international universities.\n\nBest regards,"
  );

  return (
    <section className="relative w-full bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          📞 Get in Touch
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto mb-10">
          Have questions or ready to apply?  
          Fill out the form below or use the quick contact options to start your international university journey.
        </p>

        {/* 🌟 Quick Contact Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 mb-10">
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 border-2 border-green-500 text-green-500 bg-transparent px-5 py-3 rounded-xl shadow-md w-full sm:w-auto transition duration-300 hover:bg-green-500 hover:text-white"
          >
            <FaWhatsapp size={20} className="transition duration-300 group-hover:text-white" />
            <span className="font-semibold transition duration-300 group-hover:text-white">
              WhatsApp
            </span>
          </a>

          {/* Email */}
          <a
            href={`mailto:${companyEmail}?subject=${emailSubject}&body=${emailBody}`}
            className="group flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 bg-transparent px-5 py-3 rounded-xl shadow-md w-full sm:w-auto transition duration-300 hover:bg-blue-600 hover:text-white"
          >
            <FaEnvelope size={20} className="transition duration-300 group-hover:text-white" />
            <span className="font-semibold transition duration-300 group-hover:text-white">
              Email
            </span>
          </a>

          {/* Call */}
          <a
            href={`tel:${companyPhone}`}
            className="group flex items-center justify-center gap-2 border-2 border-indigo-500 text-indigo-500 bg-transparent px-5 py-3 rounded-xl shadow-md w-full sm:w-auto transition duration-300 hover:bg-indigo-500 hover:text-white"
          >
            <FaPhone size={20} className="transition duration-300 group-hover:text-white" />
            <span className="font-semibold transition duration-300 group-hover:text-white">
              Call
            </span>
          </a>
        </div>

        {submitted ? (
          <div className="bg-green-100 text-green-700 text-lg font-semibold py-6 px-4 rounded-xl shadow-md">
            ✅ Thank you! We’ll be in touch soon.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 grid gap-6 text-left"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                className="border border-gray-300 p-3 sm:p-4 rounded-xl w-full focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                className="border border-gray-300 p-3 sm:p-4 rounded-xl w-full focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Message
              </label>
              <textarea
                name="message"
                placeholder="Tell us about your study plans or questions"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="border border-gray-300 p-3 sm:p-4 rounded-xl w-full focus:ring-2 focus:ring-blue-400 focus:outline-none transition resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-xl shadow-md transition-transform duration-300 hover:scale-105"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
