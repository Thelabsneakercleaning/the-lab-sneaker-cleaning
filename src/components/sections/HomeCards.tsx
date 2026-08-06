import MobileCards from "./MobileCards";
import Image from "next/image";

const cards = [
  {
    title: "Our Work",
    subtitle: "BEFORE & AFTER",
    description:
      "See real before and after transformations from our premium sneaker and luxury bag cleaning services.",
    image: "/images/our-work-v2.png",
    link: "/our-work",
  },
  {
    title: "Book Your Clean",
    subtitle: "ONLINE BOOKING",
    description:
      "Choose your service and book your clean in just a few simple steps.",
   image: "/images/Book-your-clean-v2.png",
    link: "/book",
  },
  {
    title: "Contact Us",
    subtitle: "GET IN TOUCH",
    description:
      "Questions, collections or bookings? We'd love to hear from you.",
    image: "/images/contact-v2.png",
    link: "/contact",
  },
];

export default function HomeCards() {
  return (
  <section className="bg-white py-24">

    {/* Mobile */}
    <MobileCards />

    {/* Desktop */}
    <div className="mx-auto hidden max-w-7xl gap-8 px-6 md:grid md:grid-cols-3">
      {cards.map((card) => (
        <a
          key={card.title}
          href={card.link}
          className="group"
        >
          <div className="overflow-hidden rounded-3xl">
            <Image
              src={card.image}
              alt={card.title}
              width={700}
              height={900}
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
              {card.subtitle}
            </p>

            <h3 className="mt-3 text-3xl font-bold text-black group-hover:text-[#00ADE4]">
              {card.title}
            </h3>

            <p className="mt-4 leading-8 text-gray-600">
              {card.description}
            </p>

            <p className="mt-8 font-semibold text-[#00ADE4]">
              Explore →
            </p>
          </div>
        </a>
      ))}
    </div>

  </section>
);
}