export default function EventCard({
  event,
  onView,
  onQuickBook,
  isBooking,
}) {
  return (
    <article className="card fade">
      <div className="card-header">
        <h2>{event.name}</h2>
        <p className="card-meta">
          {event.date} · {event.time || "Timing TBA"}
        </p>
        <p className="card-meta">{event.venue}</p>
        <span className="chip">{event.category}</span>
        {typeof event.seats === "number" && (
          <p className="card-meta">
            Seats left: <strong>{event.seats}</strong>
          </p>
        )}
      </div>

      <div className="card-actions">
        {onView && (
          <button type="button" className="btn-secondary" onClick={onView}>
            View Details
          </button>
        )}
        {onQuickBook && (
          <button
            type="button"
            className="btn-ghost"
            onClick={onQuickBook}
            disabled={isBooking}
          >
            {isBooking ? "Booking…" : "Quick Book"}
          </button>
        )}
      </div>
    </article>
  );
}
