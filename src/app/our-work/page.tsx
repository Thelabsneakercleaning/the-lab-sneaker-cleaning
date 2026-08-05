import Image from "next/image";

const work = [
  {
    title: "Regular Cleaning",
    before: "/images/work/regular-before.PNG",
    after: "/images/work/regular-after.PNG",
  },
  {
    title: "Luxury Cleaning",
    before: "/images/work/luxury-before.PNG",
    after: "/images/work/luxury-after.PNG",
  },
  {
  title: "Suede Cleaning",
  before: "/images/work/suede-cleaning-before.PNG",
  after: "/images/work/suede-cleaning-after.PNG",
},
  {
    title: "Suede Colour Restoration",
    before: "/images/work/suede-restoration-before.PNG",
    after: "/images/work/suede-restoration-after.PNG",
  },
  {
  title: "Sole Whitening",
  before: "/images/work/sole-whitening-before.PNG",
  after: "/images/work/sole-whitening-after.PNG",
},
];

export default function OurWorkPage() {
  return (
    <main className="bg-white">

      <section className="py-24">
        <h1 className="text-center text-5xl font-bold tracking-[0.2em] text-[#00ADE4]">
          OUR WORK
        </h1>
      </section>

      {work.map((item) => (
        <section
          key={item.title}
          className="mx-auto max-w-7xl border-t border-gray-200 px-6 py-24"
        >
          <h2 className="mb-14 text-center text-4xl font-semibold text-black">
            {item.title}
          </h2>

          <div className="grid gap-12 md:grid-cols-2">

            <div>
              <Image
                src={item.before}
                alt={`${item.title} Before`}
                width={900}
                height={900}
                className="w-full rounded-3xl object-cover"
              />

              <p className="mt-5 text-center text-sm tracking-[0.35em] text-gray-500">
                BEFORE
              </p>
            </div>

            <div>
              <Image
                src={item.after}
                alt={`${item.title} After`}
                width={900}
                height={900}
                className="w-full rounded-3xl object-cover transition duration-500 hover:scale-[1.02]"
              />

              <p className="mt-5 text-center text-sm tracking-[0.35em] text-gray-500">
                AFTER
              </p>
            </div>

          </div>

        </section>
      ))}

      <section className="border-t border-gray-200 px-6 py-32 text-center">

        <h2 className="text-5xl font-bold text-black">
          Ready To Restore Yours?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-gray-600">
          Professional sneaker cleaning and restoration for everyday and luxury sneakers.
        </p>

        <a
          href="/book"
          className="mt-12 inline-block rounded-full bg-[#00ADE4] px-10 py-4 text-lg font-semibold text-white transition hover:opacity-90"
        >
          Book Your Clean
        </a>

      </section>

    </main>
  );
}