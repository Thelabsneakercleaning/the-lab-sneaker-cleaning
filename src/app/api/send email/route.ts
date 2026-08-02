import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { email, fullName, bookingReference } = body;

    const { data, error } = await resend.emails.send({
      from: "The Lab <info@thelabsa.co.za>",
      to: email,
      subject: `Booking Confirmed - ${bookingReference}`,
      html: `
        <h1>Booking Confirmed</h1>

        <p>Hi ${fullName},</p>

        <p>Thank you for booking with <strong>The Lab Sneaker Cleaning</strong>.</p>

        <p>Your booking reference is:</p>

        <h2>${bookingReference}</h2>

        <p>Please keep this reference for future communication.</p>

        <p>We'll contact you shortly regarding your booking.</p>

        <br/>

        <p>Regards,</p>
        <p><strong>The Lab Sneaker Cleaning</strong></p>
      `,
    });

    if (error) {
      return NextResponse.json(error, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}