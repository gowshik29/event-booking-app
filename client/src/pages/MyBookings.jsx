import React, { useEffect, useState } from "react";
import { api } from "../utils/api";
import {
  getOfflineBookings,
  removeOfflineBooking,
  syncOfflineBookings,
} from "../utils/bookings";
import { useAuth } from "../context/AuthContext";

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [offlineBookings, setOfflineBookings] = useState([]);
  const [status, setStatus] = useState({ message: "", type: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    setOfflineBookings(getOfflineBookings());
  }, []);

  useEffect(() => {
    let isMounted = true;
    if (!user) return;

    const fetchData = async () => {
      setIsLoading(true);
      setStatus({ message: "", type: "" });
      try {
        const res = await api.get("/bookings");
        if (isMounted) {
          setBookings(res.data || []);
        }
        if (offlineBookings.length > 0) {
          const syncResult = await syncOfflineBookings();
          if (syncResult.synced > 0) {
            setStatus({
              message: `Synced ${syncResult.synced} offline booking${
                syncResult.synced > 1 ? "s" : ""
              }.`,
              type: "success",
            });
            const fresh = await api.get("/bookings");
            if (isMounted) {
              setBookings(fresh.data || []);
            }
          }
          setOfflineBookings(getOfflineBookings());
        }
      } catch (error) {
        console.warn("Failed to load bookings", error);
        if (isMounted) {
          setStatus({
            message:
              "Unable to reach the server. Showing saved offline bookings.",
            type: "error",
          });
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, [user, offlineBookings.length]);

  const hasBookings = bookings.length > 0;
  const hasOffline = offlineBookings.length > 0;

  const handleCancelBooking = async (bookingId) => {
    setCancellingId(bookingId);
    setStatus({ message: "", type: "" });
    try {
      await api.delete(`/bookings/${bookingId}`);
      setBookings((prev) => prev.filter((booking) => booking._id !== bookingId));
      setStatus({ message: "Booking cancelled.", type: "success" });
    } catch (error) {
      setStatus({
        message:
          error.response?.data?.message ||
          "Unable to cancel booking. Please try again.",
        type: "error",
      });
    } finally {
      setCancellingId(null);
    }
  };

  const handleRemoveOffline = (bookingId) => {
    removeOfflineBooking(bookingId);
    const updated = getOfflineBookings();
    setOfflineBookings(updated);
    setStatus({
      message: "Removed offline booking.",
      type: "info",
    });
  };

  return (
    <div className="container">
      <h1>My Bookings</h1>

      {status.message && (
        <p className={`status-message ${status.type || "info"}`}>
          {status.message}
        </p>
      )}
      {isLoading && (
        <p className="status-message info">Loading your bookings…</p>
      )}
      {!isLoading && !hasBookings && !hasOffline && (
        <p className="status-message info">No bookings yet.</p>
      )}

      {bookings.map((booking) => (
        <div key={booking._id} className="card" style={{ marginBottom: 10 }}>
          <h2>{booking.event.name}</h2>
          <p>
            {booking.event.date} @ {booking.event.time}
          </p>
          <p>{booking.event.venue}</p>
          <div className="card-actions" style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => handleCancelBooking(booking._id)}
              disabled={cancellingId === booking._id}
            >
              {cancellingId === booking._id ? "Removing…" : "Cancel booking"}
            </button>
          </div>
        </div>
      ))}

      {hasOffline && (
        <div style={{ marginTop: 20 }}>
          <h2>Offline bookings pending sync</h2>
          {offlineBookings.map((booking) => (
            <div key={booking.id} className="card" style={{ marginBottom: 10 }}>
              <h3>{booking.event?.name || "Unknown Event"}</h3>
              {booking.event && (
                <>
                  <p>
                    {booking.event.date} @ {booking.event.time || "TBA"}
                  </p>
                  <p>{booking.event.venue}</p>
                </>
              )}
              <p style={{ fontSize: 14, color: "#666" }}>
                Saved locally on {new Date(booking.bookedAt).toLocaleString()}
              </p>
              <div className="card-actions" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => handleRemoveOffline(booking.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
