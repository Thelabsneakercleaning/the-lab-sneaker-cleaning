import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-white pt-12 pb-20">
      <div className="mx-auto flex max-w-7xl justify-center px-6">
        <Image
          src="/images/logo.svg"
          alt="The Lab Sneaker Cleaning"
          width={900}
          height={300}
          priority
          className="w-full max-w-[520px] md:max-w-3xl"
        />
      </div>
    </section>
  );
}