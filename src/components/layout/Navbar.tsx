import Container from "../shared/Container";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <Container>
        <div className="flex h-24 items-center justify-between">

          <img
            src="/images/logo.svg"
            alt="The Lab Sneaker Cleaning"
            className="h-16 w-auto"
          />

          <div className="flex items-center gap-12">

            <a href="/our-work" className="transition hover:text-[#00ADE4]">
              Our Work
            </a>

            <a href="/book" className="transition hover:text-[#00ADE4]">
              Book Your Clean
            </a>

            <a href="/contact" className="transition hover:text-[#00ADE4]">
              Contact Us
            </a>

          </div>

          <a
            href="/client-login"
            className="rounded-full border border-black px-6 py-2 text-sm font-semibold transition hover:border-[#00ADE4] hover:text-[#00ADE4]"
          >
            Client Login
          </a>

        </div>
      </Container>
    </nav>
  );
}