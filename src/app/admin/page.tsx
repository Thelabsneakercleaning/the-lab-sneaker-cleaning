"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
function AdminDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [search, setSearch] = useState("");
const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    const { data, error } = await supabase
      .from("Bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setBookings(data || []);
  }
async function updateStatus(id: number, status: string) {

  const { error } = await supabase
    .from("Bookings")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error(error);
    return;
  }

  fetchBookings();

}
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold">
        The Lab Admin Dashboard
      </h1>

      <p className="mt-2 text-gray-600">
        Manage bookings and customers.
      </p>
<div className="mt-10 grid gap-6 md:grid-cols-5">

  <div className="rounded-2xl bg-yellow-100 p-6">
    <p className="text-sm text-yellow-700">Pending</p>
    <h2 className="mt-2 text-3xl font-bold">
      {bookings.filter((b) => b.status === "Pending").length}
    </h2>
  </div>

  <div className="rounded-2xl bg-blue-100 p-6">
    <p className="text-sm text-blue-700">Collected</p>
    <h2 className="mt-2 text-3xl font-bold">
      {bookings.filter((b) => b.status === "Collected").length}
    </h2>
  </div>

  <div className="rounded-2xl bg-purple-100 p-6">
    <p className="text-sm text-purple-700">Cleaning</p>
    <h2 className="mt-2 text-3xl font-bold">
      {bookings.filter((b) => b.status === "Cleaning").length}
    </h2>
  </div>

  <div className="rounded-2xl bg-green-100 p-6">
    <p className="text-sm text-green-700">Ready</p>
    <h2 className="mt-2 text-3xl font-bold">
      {bookings.filter((b) => b.status === "Ready").length}
    </h2>
  </div>

  <div className="rounded-2xl bg-gray-200 p-6">
    <p className="text-sm text-gray-700">Completed</p>
    <h2 className="mt-2 text-3xl font-bold">
      {bookings.filter((b) => b.status === "Completed").length}
    </h2>
  </div>

</div>

<div className="mt-8">

  <input
    type="text"
    placeholder="Search by booking reference or customer..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none focus:border-[#00ADE4]"
  />

</div>

<div className="mt-10 rounded-xl bg-white shadow">

        <table className="w-full">

          <thead className="border-b">

            <tr className="text-left">

              <th className="p-4">Reference</th>

              <th className="p-4">Customer</th>

              <th className="p-4">Phone</th>

              <th className="p-4">Date</th>
              <th className="p-4">Status</th>

              <th className="p-4">Total</th>

            </tr>

          </thead>

          <tbody>

            {bookings
  .filter((booking) =>
    booking.full_name
      ?.toLowerCase()
      .includes(search.toLowerCase()) ||
    booking.booking_reference
      ?.toLowerCase()
      .includes(search.toLowerCase())
  )
  .map((booking) => (

             <tr
  key={booking.id}
  onClick={() => setSelectedBooking(booking)}
  className="cursor-pointer border-b hover:bg-blue-50 transition"
>

                <td className="p-4 font-semibold">
                  {booking.booking_reference}
                </td>

                <td className="p-4">
                  {booking.full_name}
                </td>

                <td className="p-4">
                  {booking.phone_number}
                </td>

                <td className="p-4">
                  {booking.booking_date}
                </td>
<td className="p-4">

<select
  value={booking.status}
  onChange={(e) =>
    updateStatus(booking.id, e.target.value)
  }
  className="rounded-lg border border-gray-300 px-3 py-2"
>

<option>Pending</option>
<option>Collected</option>
<option>Cleaning</option>
<option>Ready</option>
<option>Completed</option>

</select>

</td>
                <td className="p-4 font-bold text-[#00ADE4]">
                  R{booking.total}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
{selectedBooking && (
  <div className="mt-10 rounded-2xl bg-white p-8 shadow">

    <h2 className="text-2xl font-bold">
      Booking Details
    </h2>

    <div className="mt-6 space-y-3">

      <p><strong>Reference:</strong> {selectedBooking.booking_reference}</p>

      <p><strong>Customer:</strong> {selectedBooking.full_name}</p>

      <p><strong>Phone:</strong> {selectedBooking.phone_number}</p>

      <p><strong>Email:</strong> {selectedBooking.email}</p>

      <p><strong>Booking Date:</strong> {selectedBooking.booking_date}</p>

      <p><strong>Booking Time:</strong> {selectedBooking.booking_time}</p>

      <p><strong>Collection Method:</strong> {selectedBooking.booking_method}</p>

      <p><strong>Address:</strong></p>

      <p className="ml-5 text-gray-600">
        {selectedBooking.street_address}<br />
        {selectedBooking.suburb}<br />
        {selectedBooking.city}<br />
        {selectedBooking.postal_code}
      </p>
<div className="mt-6">

  <h3 className="mb-4 text-lg font-bold">
    Services
  </h3>

  <div className="space-y-3">

    {selectedBooking.services.map((item: any, index: number) => (

      <div
        key={index}
        className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
      >

        <p className="font-semibold">
          {item.service}
        </p>

        <span className="rounded-full bg-[#00ADE4] px-3 py-1 text-sm font-semibold text-white">

          × {item.quantity}

        </span>

      </div>

    ))}

  </div>

</div>
      <p><strong>Total:</strong> R{selectedBooking.total}</p>
<p className="mt-6">

  <strong>Turnaround:</strong>{" "}

  {selectedBooking.turnaround}

</p>
    </div>

  </div>
)}
    </main>
  );
}

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signIn(e: { preventDefault: () => void }) {
    e.preventDefault();
    setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError("Incorrect email or password.");
  }

  if (checking) return null;

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
        <form onSubmit={signIn} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow">
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <input type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3" />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3" />
          {loginError && <p className="text-sm text-red-600">{loginError}</p>}
          <button type="submit" className="w-full rounded-xl bg-[#00ADE4] py-3 font-semibold text-white">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  return (
    <>
      <div className="flex justify-end bg-gray-100 px-10 pt-4">
        <button onClick={() => supabase.auth.signOut()} className="text-sm text-gray-600 underline">
          Sign out
        </button>
      </div>
      <AdminDashboard />
    </>
  );
}
