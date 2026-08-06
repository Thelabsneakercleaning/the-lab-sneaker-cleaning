import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import HomeCards from "@/components/sections/HomeCards";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="bg-white pt-8 pb-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-2xl font-bold uppercase tracking-[0.2em] text-[#00ADE4] md:text-3xl">
            ABOUT US
          </p>

          <h2 className="mt-4 text-3xl font-bold text-black md:text-4xl">
            Premium Sneaker & Luxury Bag Care
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-600 text-justify">
            At The Lab, we specialise in premium sneaker and luxury bag cleaning,
            combining professional techniques with meticulous attention to detail.
            From everyday footwear to designer collections, every item is treated
            with the highest level of care to restore its appearance and extend its life.
          </p>
        </div>
      </section>




<HomeCards />
    </>
  );
}