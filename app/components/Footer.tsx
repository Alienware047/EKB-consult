"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to your email API
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="bg-white text-gray-700">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Logo & Tagline */}
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/img/logo.png"
              alt="Study Abroad Logo"
              width={150}
              height={50}
              className="object-contain"
            />
          </Link>
          <p className="text-sm leading-relaxed text-gray-600">
            Helping students apply to top international universities with expert
            guidance every step of the way.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-indigo-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="#how-it-works" className="hover:text-indigo-500 transition">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="#testimonials" className="hover:text-indigo-500 transition">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="#contact" className="hover:text-indigo-500 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>University Applications</li>
            <li>Scholarship Guidance</li>
            <li>Visa Support</li>
            <li>Personalized Counseling</li>
          </ul>
        </div>

        {/* Social */}
        <div className="flex flex-col items-start sm:items-center lg:items-start">
          <h4 className="text-gray-900 font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-xl text-gray-500 mb-4">
            <a href="#" className="hover:text-indigo-500 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-indigo-500 transition"><FaLinkedinIn /></a>
          </div>
          <p className="text-sm text-gray-600">📞 +233 123 456 789</p>
          <p className="text-sm text-gray-600">✉️ info@studyabroad.com</p>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">
            Subscribe to Our Newsletter
          </h4>
          {submitted ? (
            <p className="text-green-600 text-sm">
              ✅ Thank you for subscribing!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Study Abroad. All rights reserved.
      </div>
    </footer>
  );
}
