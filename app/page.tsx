import Navbar from "./components/navbar";
import ImageSlider from "./components/ImageSlider";
import TopDestinations from "./components/TopDestinations";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import { Contact } from "lucide-react";
import ContactForm from "./components/ContactForm";

export default function Home() {
  return (
    <main className="relative">
      {/* <Navbar /> */}
      <ImageSlider />
      <TopDestinations/>
      <HowItWorks/>
      <Testimonials/>
      <ContactForm/>
      {/* <section className="p-10 bg-white text-gray-800">
        <h1 className="text-3xl font-bold mb-4">Content Below Slider</h1>
        <p>This section comes after the hero slider.</p>
      </section> */}
    </main>
  );
}
