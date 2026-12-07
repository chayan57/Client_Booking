
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FaClock,
  FaVideo,
  FaGlobe,
  FaArrowLeft,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function DetailsPage() {
  const router = useRouter();

  const [booking, setBooking] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [guests, setGuests] = useState("");
  const [showGuests, setShowGuests] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setBooking({
      date: params.get("date") || "",
      time: params.get("time") || "",
      timezone: params.get("timezone") || "Asia/Dhaka",
    });
  }, []);

  function formatDate(dateString) {
    if (!dateString) return "";

    const [year, month, day] = dateString.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const guestEmails = guests
        .split(/[,;\n]+/)
        .map((item) => item.trim())
        .filter(Boolean);

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: name,
          email,
          guestEmails,
          notes: message,
          meetingDate: booking.date,
          meetingTime: booking.time,
          timezone: booking.timezone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed.");
      }

      setBookingId(data.bookingId);
      setSuccess(true);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!booking) {
    return <main className="calendly-page" />;
  }

  if (!booking.date || !booking.time) {
    return (
      <main className="calendly-page">
        <div className="booking-card">
          <div className="details-section">
            <h2>Booking information not found.</h2>

            <button
              className="schedule-button"
              onClick={() => router.push("/")}
            >
              Back to Calendar
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="calendly-page">
      <div className="booking-card">

        <div className="powered-ribbon">
          <span>POWERED BY</span>
          <strong>Chayan</strong>
        </div>

        {/* LEFT EVENT DETAILS */}

        <section className="event-details">

          <button
            className="back-button"
            onClick={() => router.push("/")}
            aria-label="Go back to calendar"
          >
            <FaArrowLeft />
          </button>

          <div className="organizer-name">
            Chayan Biswas
          </div>

          <h1>
            15-minute Discussion about
            <br />
            E-commerce Website Solution
          </h1>

          <div className="event-meta">

            <div>
              <FaClock />
              <span>15 min</span>
            </div>

            <div>
              <FaVideo />
              <span>
                Web conferencing details provided upon confirmation.
              </span>
            </div>

            <div>
              <FaCalendarAlt />
              <span>
                {booking.time}, {formatDate(booking.date)}
              </span>
            </div>

            <div>
              <FaGlobe />
              <span>{booking.timezone}</span>
            </div>

          </div>

        </section>

        {/* RIGHT DETAILS SECTION */}

        <section className="details-section">

          {success ? (

            <div className="booking-success">

              <FaCheckCircle
                size={55}
                color="#16a34a"
              />

              <h2>Booking Submitted!</h2>

              <p>
                Thank you, {name}. Your booking has been
                successfully saved.
              </p>

              <p>
                We will review your booking and get back to you.
              </p>

              <p>
                <strong>Booking ID:</strong>
                <br />
                {bookingId}
              </p>

              <button
                className="schedule-button"
                onClick={() => router.push("/")}
              >
                Back to Home
              </button>

            </div>

          ) : (

            <>
              <div className="details-heading">
                <h2>Enter Details</h2>
              </div>

              <form
                className="details-form"
                onSubmit={handleSubmit}
              >

                {/* NAME */}

                <div className="form-group">
                  <label htmlFor="booking-name">
                    Name *
                  </label>

                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* EMAIL */}

                <div className="form-group">
                  <label htmlFor="booking-email">
                    Email *
                  </label>

                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* GUESTS */}

                <div className="guest-area">

                  <button
                    type="button"
                    className="add-guests-button"
                    onClick={() => {
                      setShowGuests(!showGuests);
                      if (showGuests) setGuests("");
                    }}
                  >
                    {showGuests ? "Remove guests" : "Add guests"}
                  </button>

                  {showGuests && (
                    <div className="form-group guest-input">

                      <label htmlFor="booking-guests">
                        Guest email addresses
                      </label>

                      <input
                        id="booking-guests"
                        type="text"
                        placeholder="Enter guest email addresses"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                      />

                    </div>
                  )}

                </div>

                {/* MESSAGE */}

                <div className="form-group message-group">

                  <label htmlFor="booking-message">
                    Please share anything that will help prepare for our meeting.
                  </label>

                  <textarea
                    id="booking-message"
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                </div>

                {/* TERMS */}

                <p className="terms-text">
                  By proceeding, you confirm that you have read and agree to
                  our{" "}
                  <a href="https://chayanbiswas.vercel.app/">
                    Participant Terms
                  </a>{" "}
                  and{" "}
                  <a href="https://chayanbiswas.vercel.app/">
                    Privacy Notice
                  </a>.
                </p>

                {/* ERROR */}

                {error && (
                  <p
                    style={{
                      color: "red",
                      fontSize: "14px",
                      marginBottom: "15px",
                    }}
                  >
                    {error}
                  </p>
                )}

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="schedule-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Booking..." : "Schedule Event"}
                </button>

              </form>
            </>
          )}

        </section>

      </div>

      <footer className="calendly-footer">
        <span>Cookie settings</span>
        <span>Privacy Policy</span>
      </footer>

    </main>
  );
}
