"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="min-h-screen bg-gray-50 text-gray-800 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* ✅ Hero / Banner Image */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-64 md:h-96 rounded-xl overflow-hidden mb-12 shadow-lg"
        >
          <Image
            src="/img/contact-banner.jpg" // replace with your image
            alt="Contact Banner"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-white text-4xl md:text-5xl font-extrabold drop-shadow-lg">
              Get in Touch
            </h1>
          </div>
        </motion.div>

        {/* ✅ Intro Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12"
        >
          We’re 100% online! Whether you’re ready to start your school application
          or just have a question, our team is here to assist you anytime.
        </motion.p>

        {/* ✅ Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center space-x-6 mb-16"
        >
          <a
            href="#"
            className="text-gray-500 hover:text-blue-600 text-2xl transition-colors duration-300"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-blue-600 text-2xl transition-colors duration-300"
          >
            <FaFacebook />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-blue-600 text-2xl transition-colors duration-300"
          >
            <FaTwitter />
          </a>
        </motion.div>

        {/* ✅ Contact Form (Single Source of Contact Info) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-white shadow-xl rounded-xl p-8 md:p-12 max-w-3xl mx-auto"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
