export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-5xl font-bold text-black">
          Contact Us
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          If you have any questions about your booking or our services,
          feel free to get in touch.
        </p>

        <div className="mt-16 space-y-10">

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
              Phone
            </h2>

            <p className="mt-2 text-2xl text-black">
              +27 68 047 3814
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
              Email
            </h2>

            <p className="mt-2 text-2xl text-black">
             info@thelabsneakercleaning.co.za
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
              Address
            </h2>

            <p className="mt-2 text-2xl text-black">
              50 Steve Biko Street
Potchefstroom
North West
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
              Business Hours
            </h2>

            <div className="mt-4 space-y-2 text-xl text-black">
  <p>Monday – Friday: 09:00 – 17:30</p>
  <p>Saturday: 09:00 – 14:30</p>
  <p>Sunday: Closed</p>
</div>
          </div>

          <div>
  <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00ADE4]">
    Follow Us
  </h2>

  <div className="mt-4 space-y-3 text-xl">

    <a
      href="https://instagram.com/thelabsneakercleaning"
      target="_blank"
      rel="noopener noreferrer"
      className="block hover:text-[#00ADE4]"
    >
      Instagram — @thelabsneakercleaning
    </a>

    <a
      href="https://tiktok.com/@thelabsneakercleaning"
      target="_blank"
      rel="noopener noreferrer"
      className="block hover:text-[#00ADE4]"
    >
      TikTok — @thelabsneakercleaning
    </a>

    <a
      href="https://wa.me/27680473814"
      target="_blank"
      rel="noopener noreferrer"
      className="block hover:text-[#00ADE4]"
    >
      WhatsApp — 068 047 3814
    </a>

  </div>
</div>

        </div>

      </div>
    </main>
  );
}