"use client";
export const dynamic = "force-dynamic";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function CustomerDetailsForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const serviceId = searchParams.get("service");

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
 

  function handleNext() {

    if (!fullName || !phoneNumber) {
      alert("Please complete your name and phone number.");
      return;
    }

    localStorage.setItem(
      "customer",
      JSON.stringify({
        fullName,
        phoneNumber,
        email,
      })
    );

    router.push(`/book/complete?service=${serviceId}`);
  }

  return (
  <main className="min-h-screen bg-white flex items-center justify-center px-6">

    <div className="w-full max-w-xl">

      <p className="text-center text-sm font-semibold tracking-[0.35em] uppercase text-[#00ADE4]">
        BOOK YOUR CLEAN
      </p>

      <h1 className="mt-5 text-center text-5xl font-bold text-black">
        Customer Details
      </h1>

      <p className="mt-5 text-center text-gray-500">
        We'll use these details to confirm your booking and contact you if needed.
      </p>

      <div className="mt-14 space-y-6">

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
        />

        <input
          type="email"
          placeholder="Email Address (Optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
        />

      </div>

      <button
        onClick={handleNext}
        className="mt-12 w-full rounded-xl bg-[#00ADE4] py-4 text-lg font-semibold text-white transition hover:opacity-90"
      >
        Next →
      </button>

    </div>

  </main>
);
}
export default function CustomerDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CustomerDetailsForm />
    </Suspense>
  );
}