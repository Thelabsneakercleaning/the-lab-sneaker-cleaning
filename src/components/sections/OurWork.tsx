export default function Services() {
  const services = [
    {
      title: "Regular Cleaning",
      description: "Premium care for everyday sneakers.",
    },
    {
      title: "Luxury Cleaning",
      description: "Premium care for luxury and designer sneakers.",
    },
    {
      title: "Suede Restoration",
      description: "Expert care for suede and nubuck.",
    },
    {
      title: "Sole Whitening",
      description: "Restore clarity and reduce yellowing.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-white py-36"
    >
      <div className="mx-auto max-w-5xl px-6 text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
          SERVICES
        </p>

        <h2 className="mt-6 text-5xl font-bold text-black">
          Designed Around Every Pair
        </h2>

        <div className="mt-20 space-y-14">

          {services.map((service) => (
            <div
              key={service.title}
              className="border-b border-gray-200 pb-12"
            >
              <h3 className="text-3xl font-semibold text-black">
                {service.title}
              </h3>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-700">
                {service.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}