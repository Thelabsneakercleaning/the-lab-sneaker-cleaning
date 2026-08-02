"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { services } from "@/data/services";

export default function BookPage() {
const [order, setOrder] = useState<Record<number, number>>({});
const router = useRouter();
  
  const total = services.reduce((sum, service) => {

  const quantity = order[service.id] || 0;

  return sum + service.price * quantity;

}, 0);
  return (
    <main className="bg-white min-h-screen">

      <section className="mx-auto max-w-7xl px-6 py-24">

        <p className="text-center text-sm font-semibold tracking-[0.35em] uppercase text-[#00ADE4]">
          BOOK YOUR CLEAN
        </p>

        <h1 className="mt-5 text-center text-5xl font-bold text-black">
          Select Your Service
        </h1>

        

      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:grid-cols-2 xl:grid-cols-3">

        {services.map((service) => (

      <div
  key={service.id}
  onClick={() => {

  if (order[service.id]) {

    const updatedOrder = { ...order };

    delete updatedOrder[service.id];

    setOrder(updatedOrder);

  } else {

    setOrder({
      ...order,
      [service.id]: 1,
    });

  }

}}

  className={`group cursor-pointer rounded-3xl border bg-white p-10 transition duration-300 hover:-translate-y-2 hover:shadow-xl

  ${
    order[service.id]
      ? "border-[#00ADE4] shadow-lg"
      : "border-gray-200 hover:border-[#00ADE4]"
  }`}
>

          <h2 className="text-3xl font-bold text-black">

  {order[service.id] && (
    <span className="mr-3 text-[#00ADE4]">
      ✓
    </span>
  )}

  {service.title}

</h2>
         
            

            <p className="mt-6 leading-8 text-gray-600">
              {service.description}
            </p>
<div className="mt-10 flex items-center justify-between">

  <span className="text-3xl font-bold text-[#00ADE4]">
    R{service.price}
  </span>

</div>
            {order[service.id] && (

<div className="mt-8 border-t border-gray-200 pt-6">

  <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
    Quantity
  </p>

  <div className="flex items-center justify-center gap-6">

    <button

      onClick={(e) => {

        e.stopPropagation();

        if (order[service.id] === 1) {

          const updatedOrder = { ...order };

          delete updatedOrder[service.id];

          setOrder(updatedOrder);

        } else {

          setOrder({

            ...order,

            [service.id]: order[service.id] - 1,

          });

        }

      }}

      className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 text-2xl font-bold transition hover:border-[#00ADE4] hover:text-[#00ADE4]"

    >

      −

    </button>

    <span className="text-2xl font-bold">

      {order[service.id]}

    </span>

    <button

      onClick={(e) => {

        e.stopPropagation();

        setOrder({

          ...order,

          [service.id]: order[service.id] + 1,

        });

      }}

      className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 text-2xl font-bold transition hover:border-[#00ADE4] hover:text-[#00ADE4]"

    >

      +

    </button>

  </div>

</div>

)}

          </div>

        ))}
<div className="mt-16 rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
    BOOKING SUMMARY
  </p>

  <h2 className="mt-4 text-3xl font-bold text-black">
    Selected Services
  </h2>

  <div className="mt-8 space-y-4">

    {services
      .filter((service) => order[service.id])
      .map((service) => (

        <div
          key={service.id}
          className="flex items-center justify-between border-b border-gray-100 pb-4"
        >

          <div>

            <h3 className="font-semibold text-black">
              {service.title}
            </h3>

            <p className="text-gray-500">
              Quantity: {order[service.id]}
            </p>

          </div>

          <span className="font-bold text-[#00ADE4]">
            R{service.price * order[service.id]}
          </span>

        </div>
        

      ))}

  </div>
<hr className="my-8" />

<div className="flex items-center justify-between">

  <h2 className="text-3xl font-bold">
    Total
  </h2>

  <span className="text-3xl font-bold text-[#00ADE4]">

    R{total}

  </span>

</div>
{total > 0 ? (

  <button

  onClick={() => {

    localStorage.setItem(

      "lab-order",

      JSON.stringify(order)

    );

    router.push("/book/details");

  }}

  className="mt-10 w-full rounded-xl bg-[#00ADE4] py-4 text-lg font-semibold text-white transition hover:opacity-90"

>

  Continue →

</button>

) : (

  <div className="mt-10 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5 text-center">

    <p className="font-medium text-gray-600">
      Select at least one service to continue.
    </p>

  </div>

)}
</div>
      </section>

    </main>
  );
}