import { api } from "./api";
import { storage } from "./storage";

const OFFLINE_BOOKINGS_KEY = "offlineBookings";

const safeEventSnapshot = (event) => {
  if (!event) return null;
  const {
    _id,
    id,
    name,
    description,
    date,
    time,
    venue,
    category,
    seats,
  } = event;

  const eventId = _id || id;
  if (!eventId) return null;

  return {
    id: eventId,
    name,
    description,
    date,
    time,
    venue,
    category,
    seats,
  };
};

const randomId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `offline-${Date.now()}`;

export const getOfflineBookings = () =>
  storage.get(OFFLINE_BOOKINGS_KEY) || [];

const saveOfflineBookings = (bookings) => {
  storage.set(OFFLINE_BOOKINGS_KEY, bookings);
};

export const removeOfflineBooking = (id) => {
  const current = getOfflineBookings();
  saveOfflineBookings(current.filter((booking) => booking.id !== id));
};

export const addOfflineBooking = (booking) => {
  const current = getOfflineBookings();
  saveOfflineBookings([...current, booking]);
};

export async function tryBookEvent({ eventId, event }) {
  const snapshot = safeEventSnapshot(event);
  const id = eventId || snapshot?.id;
  if (!id && !snapshot) {
    return {
      success: false,
      message: "Event information missing. Please refresh and try again.",
    };
  }

  const session = storage.get("user");

  if (session?.token) {
    try {
      await api.post("/bookings", { eventId: id });

      return {
        success: true,
        message: "Booking successful!",
        origin: "server",
      };
    } catch (error) {
      if (error.response) {
        return {
          success: false,
          message:
            error.response.data?.message ||
            error.response.data?.msg ||
            "Booking failed.",
          origin: "server",
        };
      }

      console.warn(
        "Server booking failed, falling back to offline storage",
        error
      );
    }
  }

  addOfflineBooking({
    id: randomId(),
    event: snapshot,
    bookedAt: new Date().toISOString(),
    userEmail: session?.user?.email || "guest",
    origin: session?.token ? "offline-sync" : "guest-offline",
  });

  return {
    success: true,
    message: session?.token
      ? "Server unreachable. Saved booking locally."
      : "Login to sync bookings later. Saved locally for now.",
    origin: "local",
  };
}

export async function syncOfflineBookings() {
  const session = storage.get("user");
  const offline = getOfflineBookings();
  if (!session?.token || offline.length === 0) {
    return { synced: 0, remaining: offline.length };
  }

  const stillPending = [];
  let synced = 0;

  for (const booking of offline) {
    const eventId = booking.event?.id;
    if (!eventId) continue;

    try {
      await api.post("/bookings", { eventId });
      synced += 1;
    } catch (error) {
      console.warn("Failed to sync offline booking", booking, error);
      stillPending.push(booking);
    }
  }

  saveOfflineBookings(stillPending);
  return { synced, remaining: stillPending.length };
}

