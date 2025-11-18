import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";
import { tryBookEvent } from "../utils/bookings";

export default function Home({
  events,
  statusNotice,
  isLoading,
  onRefresh,
  lastUpdatedAt,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [actionStatus, setActionStatus] = useState({
    type: "",
    message: "",
  });
  const [bookingEventId, setBookingEventId] = useState(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return events.filter((event) => {
      if (category !== "All" && event.category !== category) return false;
      if (
        search &&
        !event.name.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [events, category, search]);

  return (
    <div className="container fade-in">
      <h1 className="page-title">Explore Events</h1>

      {isLoading && (
        <p className="status-message info">Loading the latest events…</p>
      )}
      {statusNotice?.message && (
        <p className={`status-message ${statusNotice.type || "info"}`}>
          {statusNotice.message}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          placeholder="Search events…"
          onChange={(e) => setSearch(e.target.value)}
        />
        <select onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Startup</option>
          <option>Hackathon</option>
          <option>Meetup</option>
        </select>
        {onRefresh && (
          <button
            type="button"
            className="btn-ghost"
            style={{ width: "auto" }}
            onClick={onRefresh}
          >
            Refresh
          </button>
        )}
        {lastUpdatedAt && (
          <span className="hint">
            Updated {new Date(lastUpdatedAt).toLocaleTimeString()}
          </span>
        )}
      </div>

      {actionStatus.message && (
        <p className={`status-message ${actionStatus.type || "info"}`}>
          {actionStatus.message}
        </p>
      )}

      {!isLoading && filtered.length === 0 && (
        <p className="status-message info">No events matched your filters.</p>
      )}

      <div className="grid">
        {filtered.map((ev) => {
          const id = ev._id || ev.id;
          const isBooking = bookingEventId === id;

          const handleQuickBook = async () => {
            setBookingEventId(id);
            setActionStatus({ message: "", type: "" });
            const result = await tryBookEvent({ eventId: id, event: ev });
            setActionStatus({
              message: result.message,
              type: result.success
                ? result.origin === "server"
                  ? "success"
                  : "info"
                : "error",
            });
            setBookingEventId(null);
          };

          return (
            <EventCard
              key={id}
              event={ev}
              onView={() => navigate(`/event/${id}`)}
              onQuickBook={handleQuickBook}
              isBooking={isBooking}
              updatedAt={lastUpdatedAt}
            />
          );
        })}
      </div>
    </div>
  );
}
