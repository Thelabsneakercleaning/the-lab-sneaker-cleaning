import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">

        <Image
          src="/images/logo.svg"
          alt="The Lab Sneaker Cleaning"
          width={900}
          height={300}
          priority
          className="w-[140%] max-w-none md:w-full md:max-w-3xl"
        />

        

       

      </div>
    </section>
  );
}