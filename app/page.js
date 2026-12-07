
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  FaClock,
  FaVideo,
  FaGlobe,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const timeSlots = [
  "09:00am",
  "10:00am",
  "11:00am",
  "12:00pm",
  "02:00pm",
  "03:00pm",
  "04:00pm",
  "05:00pm",
];

export default function Home() {
  const router = useRouter();

  const [today, setToday] = useState(null);
  const [month, setMonth] = useState(null);
  const [currentTime, setCurrentTime] = useState("");

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [timezone, setTimezone] = useState("Asia/Dhaka");

  // Initialize date after component mounts
  useEffect(() => {
    const now = new Date();

    setToday(now);
    setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  }, []);

  // Timezone clock
  useEffect(() => {
    function updateTime() {
      setCurrentTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    }

    updateTime();

    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, [timezone]);

  // Prevent prerender date error
  if (!today || !month) {
    return <main className="calendly-page" />;
  }

  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const firstDay =
    (new Date(year, monthIndex, 1).getDay() + 6) % 7;

  const totalDays = new Date(year, monthIndex + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const monthName = month.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function isPast(day) {
    const date = new Date(year, monthIndex, day);

    return (
      date <
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      )
    );
  }

  function changeMonth(value) {
    setMonth(new Date(year, monthIndex + value, 1));
    setSelectedDate(null);
    setSelectedTime("");
  }

  function selectDate(day) {
    if (isPast(day)) return;

    setSelectedDate(new Date(year, monthIndex, day));
    setSelectedTime("");
  }

  function goToDetails() {
    if (!selectedDate || !selectedTime) return;

    const date = [
      selectedDate.getFullYear(),
      String(selectedDate.getMonth() + 1).padStart(2, "0"),
      String(selectedDate.getDate()).padStart(2, "0"),
    ].join("-");

    const params = new URLSearchParams({
      date,
      time: selectedTime,
      timezone,
    });

    router.push(`/details?${params.toString()}`);
  }

  return (
    <main className="calendly-page">

      <div className="booking-card">

        {/* POWERED BY RIBBON */}

        <div className="powered-ribbon">
          <span>POWERED BY</span>
          <strong>Chayan</strong>
        </div>

        {/* LEFT EVENT DETAILS */}

        <section className="event-details">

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

          </div>

        </section>

        {/* RIGHT CALENDAR */}

        <section className="calendar-section">

          <div className="calendar-title">
            <h2>Select a Date & Time</h2>
          </div>

          <div
            className={`calendar-layout ${
              selectedDate ? "has-selection" : ""
            }`}
          >

            {/* CALENDAR MAIN */}

            <div className="calendar-main">

              <div className="month-header">

                <button
                  onClick={() => changeMonth(-1)}
                  disabled={
                    year === today.getFullYear() &&
                    monthIndex <= today.getMonth()
                  }
                  aria-label="Previous month"
                >
                  <FaChevronLeft />
                </button>

                <strong>{monthName}</strong>

                <button
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                >
                  <FaChevronRight />
                </button>

              </div>

              {/* CALENDAR GRID */}

              <div className="calendar-grid">

                {weekdays.map((day) => (
                  <div className="weekday" key={day}>
                    {day}
                  </div>
                ))}

                {days.map((day, index) => {
                  if (day === null) {
                    return <div key={`empty-${index}`} />;
                  }

                  const disabled = isPast(day);

                  const active =
                    selectedDate?.getDate() === day &&
                    selectedDate?.getMonth() === monthIndex &&
                    selectedDate?.getFullYear() === year;

                  const isToday =
                    today.getDate() === day &&
                    today.getMonth() === monthIndex &&
                    today.getFullYear() === year;

                  return (
                    <button
                      key={day}
                      disabled={disabled}
                      onClick={() => selectDate(day)}
                      className={[
                        "calendar-day",
                        disabled ? "past-day" : "available-day",
                        active ? "active-day" : "",
                        isToday ? "today-day" : "",
                      ].join(" ")}
                    >
                      {day}

                      {isToday && (
                        <span className="today-dot" />
                      )}
                    </button>
                  );
                })}

              </div>

              {/* TIMEZONE */}

              <div className="timezone-area">

                <strong>Time zone</strong>

                <div className="timezone-control">

                  <FaGlobe />

                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    <option value="Asia/Dhaka">Asia/Dhaka</option>
                    <option value="Asia/Dubai">Asia/Dubai</option>
                    <option value="Europe/London">Europe/London</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="America/Los_Angeles">
                      America/Los_Angeles
                    </option>
                  </select>

                  <span>({currentTime})</span>

                </div>

              </div>

            </div>

            {/* AVAILABLE TIMES */}

            {selectedDate && (
              <div className="available-times">

                <h3>
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </h3>

                <p>Available times</p>

                <div className="time-list">

                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      className={
                        selectedTime === time
                          ? "time-button chosen-time"
                          : "time-button"
                      }
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}

                </div>

                {selectedTime && (
                  <button
                    className="next-button"
                    onClick={goToDetails}
                  >
                    Next
                  </button>
                )}

              </div>
            )}

          </div>

        </section>

      </div>

      {/* FOOTER */}

      <footer className="calendly-footer">
        <span>Cookie settings</span>
        <span>Privacy Policy</span>
      </footer>

    </main>
  );
}
