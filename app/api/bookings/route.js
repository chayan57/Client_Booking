
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Booking from "@/models/Booking";

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();

    const {
      fullName,
      email,
      guestEmails,
      notes,
      meetingDate,
      meetingTime,
      timezone,
    } = body;

    // Required field validation
    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !meetingDate ||
      !meetingTime
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Invalid email address." },
        { status: 400 }
      );
    }

    // Guest email processing
    const guests = Array.isArray(guestEmails)
      ? guestEmails
      : typeof guestEmails === "string"
        ? guestEmails.split(",")
        : [];

    const cleanGuests = guests
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    if (cleanGuests.some((guest) => !emailRegex.test(guest))) {
      return NextResponse.json(
        { success: false, message: "Invalid guest email address." },
        { status: 400 }
      );
    }

    // Save booking
    const booking = await Booking.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      guestEmails: cleanGuests,
      notes: notes?.trim() || "",
      meetingDate,
      meetingTime,
      timezone: timezone || "Asia/Dhaka",
      duration: 15,
      status: "pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking saved successfully!",
        bookingId: booking._id.toString(),
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Booking API Error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "This time slot is already booked. Please select another time.",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
