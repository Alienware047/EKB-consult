"use client";
import { motion } from "framer-motion";

const steps = [
  { id: 1, title: "Search Programs", text: "Browse universities and courses across the globe." },
  { id: 2, title: "Apply Online", text: "Submit your applications with our expert guidance." },
  { id: 3, title: "Get Admitted", text: "Receive your offer letter and secure your place." },
  { id: 4, title: "Travel & Study", text: "Pack your bags and begin your global journey." },
];

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">🧭 How It Works</h2>
        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white shadow-lg p-6 rounded-xl border border-gray-200"
            >
              <div className="text-4xl font-bold text-indigo-600 mb-4">{step.id}</div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
