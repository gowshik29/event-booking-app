import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../utils/api";
import { tryBookEvent } from "../utils/bookings";
import { useAuth } from "../context/AuthContext";

export default function EventDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [isBooking, setIsBooking] = useState(false);
  const [feedback, setFeedback] = useState({ message: "", type: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchEvent = async () => {
      setIsLoading(true);
      setError("");
      try {
        const res = await api.get(`/events/${id}`);
        if (isMounted) {
          setEvent(res.data);
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load this event. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchEvent();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleBook = async () => {
    if (!event || isBooking) return;
    setIsBooking(true);
    setFeedback({ message: "", type: "" });

    const result = await tryBookEvent({ eventId: id, event });
    setFeedback({
      message: result.message,
      type: result.success
        ? result.origin === "server"
          ? "success"
          : "info"
        : "error",
    });
    setIsBooking(false);
  };

  if (isLoading) {
    return (
      <div className="container">
        <p className="status-message info">Loading event details…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <p className="status-message error">{error}</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container">
        <p className="status-message error">
          Event not found. It may have been removed.
        </p>
      </div>
    );
  }

  return (
    <div className="container fade">
      <div className="card">
        <h1>{event.name}</h1>
        <p>{event.description}</p>
        <p>
          {event.date} @ {event.time}
        </p>
        <p>{event.venue}</p>
        <p>Category: {event.category}</p>
        <p>Seats left: {event.seats}</p>

        <button
          onClick={handleBook}
          style={{ marginTop: 10 }}
          disabled={isBooking}
        >
          {isBooking
            ? "Booking…"
            : isAuthenticated
            ? "Book Event"
            : "Book as Guest"}
        </button>
        {!isAuthenticated && (
          <p className="hint">
            Not signed in? We will save this request locally so you can sync it
            after logging in.
          </p>
        )}
        {feedback.message && (
          <p className={`status-message ${feedback.type || "info"}`}>
            {feedback.message}
          </p>
        )}
      </div>
    </div>
  );
}
