export default function Services() {
 const services = [
  {
    title: "Regular Cleaning",
    description: "Premium care for everyday sneakers.",
    price: "R100",
  },
  {
    title: "Luxury Cleaning",
    description: "Premium care for luxury and designer sneakers.",
    price: "R180",
  },
  {
  title: "Suede Cleaning",
  description: "Premium care and protection for suede & nubuck materials.",
  price: "R130",
},
{
  title: "Suede Colour Restoration",
  description: "Restore faded suede colour while protecting the material.",
  price: "R200",
},
  {
    title: "Sole Whitening",
    description: "Whitening to restore clarity and reduce yellowing.",
    price: "R130",
  },
];

  return (
    <section
      id="services"
      className="bg-white py-40"
    >
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
          OUR SERVICES
        </p>

        <h2 className="mt-4 text-5xl font-bold text-black">
  Our Services
</h2>

<p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
  Every pair receives the same standard of care.
</p>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-gray-200 bg-white p-12 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <h3 className="text-2xl font-semibold text-black">
  {service.title}
</h3>

<p className="mt-4 leading-8 text-gray-600">
  {service.description}
</p>

<p className="mt-8 whitespace-pre-line text-3xl font-bold text-[#00ADE4]">
  {service.price}
</p>

<button className="mt-8 rounded-full bg-[#00ADE4] px-10 py-4 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-sky-500">
  BOOK NOW
</button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}