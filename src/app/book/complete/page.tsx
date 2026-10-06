"use client";

import { useEffect, useState } from "react";
import { services } from "@/data/services";
import { supabase } from "@/lib/supabase";

export default function CompleteBookingPage() {
  const [savedOrder, setSavedOrder] = useState<Record<number, number>>({});

const [bookingMethod, setBookingMethod] = useState("");

const [streetAddress, setStreetAddress] = useState("");
const [suburb, setSuburb] = useState("");
const [city, setCity] = useState("");
const [postalCode, setPostalCode] = useState("");

const [bookingDate, setBookingDate] = useState("");
const [bookingTime, setBookingTime] = useState("");

const [turnaround, setTurnaround] = useState("72 Hours");
const [confirmed, setConfirmed] = useState(false);
const [loading, setLoading] = useState(false);
const [bookingComplete, setBookingComplete] = useState(false);
useEffect(() => {
  const order = JSON.parse(
    localStorage.getItem("lab-order") || "{}"
  );

  setSavedOrder(order);

}, []);
  const selectedServices = services.filter(
  (service) => savedOrder[service.id]
);
const servicesTotal = selectedServices.reduce((sum, service) => {

  return sum + service.price * savedOrder[service.id];

}, 0);

const turnaroundFee =
  turnaround === "72 Hours"
    ? 0
    : turnaround === "48 Hours"
    ? 100
    : 150;

const total =
  servicesTotal + turnaroundFee;
  const selectedDate = bookingDate
  ? new Date(bookingDate)
  : null;

const isSunday =
  selectedDate?.getDay() === 0;
  const weekdayTimes = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
];

const saturdayTimes = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
];
async function handleConfirmBooking() {
 if (!confirmed) {
    alert("Please confirm your booking details first.");
    return;
  }

  setLoading(true);
  const customer = JSON.parse(
  localStorage.getItem("customer") || "{}"
);
console.log({
  bookingDate,
  bookingTime,
  bookingMethod,
});
const booking = {
  full_name: customer.fullName,
  phone_number: customer.phoneNumber,
  email: customer.email,

  booking_method: bookingMethod,

  street_address: streetAddress,
  suburb,
  city,
  postal_code: postalCode,

  booking_date: bookingDate,
  booking_time: bookingTime,

  turnaround,

  services: selectedServices.map((service) => ({
    service: service.title,
    quantity: savedOrder[service.id],
  })),

  total,
};
const { data, error } = await supabase
  .from("Bookings")
  .insert([booking])
  .select()
  .single();

if (error || !data) {
  console.error("Supabase booking error:", error);
  alert(error?.message || "We could not save your booking. Please try again.");
  setLoading(false);
  return;
}

const bookingReference = `LAB-${String(data.id).padStart(6, "0")}`;
  await fetch("/api/send-email", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email: customer.email,
    fullName: customer.fullName,
    bookingReference,
  }),
});
setBookingComplete(true);

localStorage.removeItem("lab-order");
localStorage.removeItem("customer");

setLoading(false);

return;
}
if (bookingComplete) {
  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-gray-200 bg-white p-10 shadow-sm">

        <p className="text-sm font-semibold tracking-[0.35em] text-[#00ADE4]">
          BOOKING CONFIRMED
        </p>

        <h1 className="mt-4 text-5xl font-bold text-black">
          Thank You.
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Your booking has been received successfully.
        </p>

        <div className="mt-10 space-y-5 rounded-2xl bg-gray-50 p-6">

          <div className="flex justify-between">
            <span className="text-gray-500">Booking Date</span>
            <span className="font-semibold">{bookingDate}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Booking Time</span>
            <span className="font-semibold">{bookingTime}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Turnaround</span>
            <span className="font-semibold">{turnaround}</span>
          </div>

          <div className="border-t pt-5 flex justify-between text-2xl font-bold">
            <span>Total</span>
            <span className="text-[#00ADE4]">R{total}</span>
          </div>

        </div>

        <p className="mt-8 text-center text-gray-600">
          We'll contact you shortly to confirm your booking.
        </p>

        <button
          onClick={() => window.location.href = "/"}
          className="mt-10 w-full rounded-2xl bg-[#00ADE4] py-5 text-lg font-semibold text-white transition hover:opacity-90"
        >
          Return Home
        </button>

      </div>
    </main>
  );
}
return (
  <main className="min-h-screen bg-white py-20 px-6">

    <section className="mx-auto max-w-5xl">

      <div className="mb-14 text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
          BOOK YOUR CLEAN
        </p>

        <h1 className="mt-5 text-5xl font-bold text-black">
          Complete Your Booking
        </h1>

        <p className="mt-5 text-lg text-gray-500">
          Just a few more details and we'll be ready to care for your sneakers.
        </p>

      </div>

      {/* Selected Services Card */}

   <div className="mx-auto max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
    SELECTED SERVICES
  </p>

  <h2 className="mt-3 text-3xl font-bold text-black">
    Your Booking
  </h2>

  <div className="mt-8 space-y-6">

    {selectedServices.map((service) => (

      <div
        key={service.id}
        className="flex items-center justify-between border-b border-gray-100 pb-6"
      >

        <div>

          <h3 className="text-xl font-semibold">
            {service.title}
          </h3>

          <p className="mt-1 text-gray-500">
            Quantity × {savedOrder[service.id]}
          </p>

        </div>

        <div className="text-right">

          <p className="text-2xl font-bold text-[#00ADE4]">
            R{service.price * savedOrder[service.id]}
          </p>

        </div>

      </div>

    ))}

  </div>

</div>

     <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
    BOOKING METHOD
  </p>

  <h2 className="mt-3 text-3xl font-bold text-black">
    How would you like to book?
  </h2>

  <p className="mt-4 text-gray-500">
    Choose whether you'll drop your sneakers off or if you'd like us to collect them.
  </p>

  <div className="mt-8 space-y-4">

    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-[#00ADE4]">

      <div>

        <h3 className="font-semibold text-lg">
          Drop Off
        </h3>

        <p className="text-sm text-gray-500">
          Bring your sneakers to The Lab.
        </p>

      </div>

      <input
        type="radio"
        name="bookingMethod"
        value="Drop Off"
        checked={bookingMethod === "Drop Off"}
        onChange={(e) => setBookingMethod(e.target.value)}
      />

    </label>

    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-[#00ADE4]">

      <div>

        <h3 className="font-semibold text-lg">
          Collection
        </h3>

        <p className="text-sm text-gray-500">
          We'll collect your sneakers from your address.
        </p>

      </div>

      <input
        type="radio"
        name="bookingMethod"
        value="Collection"
        checked={bookingMethod === "Collection"}
        onChange={(e) => setBookingMethod(e.target.value)}
      />

    </label>

  </div>

</div>

     {bookingMethod === "Collection" && (

  <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
      COLLECTION ADDRESS
    </p>

    <h2 className="mt-3 text-3xl font-bold text-black">
      Where should we collect?
    </h2>

    <p className="mt-4 text-gray-500">
      Enter the address where we'll collect your sneakers.
    </p>

    <div className="mt-8 space-y-5">

      <input
        type="text"
        placeholder="Street Address"
        value={streetAddress}
        onChange={(e) => setStreetAddress(e.target.value)}
        className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
      />

      <input
        type="text"
        placeholder="Suburb"
        value={suburb}
        onChange={(e) => setSuburb(e.target.value)}
        className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
      />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
      />

      <input
        type="text"
        placeholder="Postal Code"
        value={postalCode}
        onChange={(e) => setPostalCode(e.target.value)}
        className="w-full rounded-2xl border border-gray-300 px-5 py-4 outline-none transition focus:border-[#00ADE4]"
      />

    </div>

  </div>

)}

      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
    BOOKING DATE
  </p>

  <h2 className="mt-3 text-3xl font-bold text-black">
    Choose your preferred date
  </h2>

  <p className="mt-4 text-gray-500">
    Select the date you'd like to drop off your sneakers or have them collected.
  </p>

  <input
    type="date"
    value={bookingDate}
    min={new Date().toISOString().split("T")[0]}
    onChange={(e) => setBookingDate(e.target.value)}
    className="mt-8 w-full rounded-2xl border border-gray-300 px-5 py-4 text-lg outline-none transition focus:border-[#00ADE4] focus:ring-2 focus:ring-[#00ADE4]/20"
  />
{isSunday && (
  <p className="mt-4 rounded-2xl bg-red-50 p-4 font-medium text-red-600">
    The Lab is closed on Sundays. Please choose another date.
  </p>
)}
</div>

      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
    BOOKING TIME
  </p>

  <h2 className="mt-3 text-3xl font-bold text-black">
    Choose your preferred time
  </h2>

  <p className="mt-4 text-gray-500">
    Select a convenient time for your drop off or collection.
  </p>

  <select
    value={bookingTime}
    onChange={(e) => setBookingTime(e.target.value)}
  disabled={!bookingDate || isSunday}
    className="mt-8 w-full rounded-2xl border border-gray-300 px-5 py-4 text-lg outline-none transition focus:border-[#00ADE4] focus:ring-2 focus:ring-[#00ADE4]/20 disabled:bg-gray-100 disabled:text-gray-400"
  >

    <option value="">
      Select a time
    </option>

    {(new Date(bookingDate).getDay() === 6
      ? saturdayTimes
      : weekdayTimes
    ).map((time) => (

      <option key={time} value={time}>
        {time}
      </option>

    ))}

  </select>

</div>

      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
    TURNAROUND TIME
  </p>

  <h2 className="mt-3 text-3xl font-bold text-black">
    Choose your turnaround
  </h2>

  <p className="mt-4 text-gray-500">
    Need your sneakers sooner? Upgrade your turnaround time.
  </p>

  <div className="mt-8 space-y-4">

    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-[#00ADE4]">

      <div>

        <h3 className="font-semibold text-lg">
          Standard Service
        </h3>

        <p className="text-sm text-gray-500">
          72-Hour Turnaround
        </p>

        <p className="mt-1 font-medium text-[#00ADE4]">
          Included in your service price
        </p>

      </div>

      <input
        type="radio"
        name="turnaround"
        value="72 Hours"
        checked={turnaround === "72 Hours"}
        onChange={(e) => setTurnaround(e.target.value)}
      />

    </label>

    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-[#00ADE4]">

      <div>

        <h3 className="font-semibold text-lg">
          Priority Service
        </h3>

        <p className="text-sm text-gray-500">
          48-Hour Turnaround
        </p>

        <p className="mt-1 font-medium text-[#00ADE4]">
          +R100
        </p>

      </div>

      <input
        type="radio"
        name="turnaround"
        value="48 Hours"
        checked={turnaround === "48 Hours"}
        onChange={(e) => setTurnaround(e.target.value)}
      />

    </label>

    <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-[#00ADE4]">

      <div>

        <h3 className="font-semibold text-lg">
          Express Service
        </h3>

        <p className="text-sm text-gray-500">
          24-Hour Turnaround
        </p>

        <p className="mt-1 font-medium text-[#00ADE4]">
          +R150
        </p>

      </div>

      <input
        type="radio"
        name="turnaround"
        value="24 Hours"
        checked={turnaround === "24 Hours"}
        onChange={(e) => setTurnaround(e.target.value)}
      />

    </label>

  </div>

</div>

      <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

  <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00ADE4]">
    REVIEW & CONFIRM
  </p>

  <h2 className="mt-3 text-3xl font-bold text-black">
    Final Review
  </h2>

  <p className="mt-4 text-gray-500">
    Please review your booking before confirming.
  </p>

  <div className="mt-10 space-y-5">
<div>

  <p className="text-gray-600 mb-3">
    Services
  </p>

  <div className="space-y-3">

    {selectedServices.map((service) => (

      <div
        key={service.id}
        className="flex justify-between"
      >

        <span>
          {service.title} × {savedOrder[service.id]}
        </span>

        <span className="font-semibold">
          R{service.price * savedOrder[service.id]}
        </span>

      </div>

    ))}

  </div>

</div>

   <div className="flex justify-between">

  <span className="text-gray-600">
    Booking Date
  </span>

  <span className="font-semibold">
    {bookingDate || "-"}
  </span>

</div>
<div className="flex justify-between">

  <span className="text-gray-600">
    Booking Time
  </span>

  <span className="font-semibold">
    {bookingTime || "-"}
  </span>

</div>
    <hr />

    <div className="flex items-center justify-between">

      <span className="text-2xl font-bold">
        Total
      </span>

      <span className="text-3xl font-bold text-[#00ADE4]">
        R{total}
      </span>

    </div>

  </div>

  <label className="mt-10 flex items-start gap-3">

  <input
    type="checkbox"
    className="mt-1"
    checked={confirmed}
    onChange={(e) => setConfirmed(e.target.checked)}
  />

  <span className="text-gray-600">
    I confirm that all my booking details are correct.
  </span>

</label>


    <button
  onClick={handleConfirmBooking}
  disabled={loading}
  className="mt-12 w-full rounded-xl bg-[#00ADE4] py-4 text-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
>
  {loading ? "Saving Booking..." : "Confirm Booking"}
</button>

</div>

    </section>

  </main>
);
 
  
}