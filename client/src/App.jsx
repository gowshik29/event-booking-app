import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EventDetail from "./pages/EventDetail";
import MyBookings from "./pages/MyBookings";
import ProtectedRoute from "./components/ProtectedRoute";
import { api } from "./utils/api";
import { EVENTS } from "./data/events";
import { AuthProvider } from "./context/AuthContext";

function AppContent() {
  const [events, setEvents] = useState(() =>
    EVENTS.map((event) => ({ ...event, _id: event.id }))
  );
  const [statusNotice, setStatusNotice] = useState({ type: "", message: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null);

  const fetchEvents = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/events");
      if (!Array.isArray(res.data)) {
        throw new Error("Invalid events payload");
      }
      setEvents(res.data);
      setStatusNotice(
        res.data.length
          ? { type: "", message: "" }
          : {
              type: "info",
              message: "No events found in the database yet.",
            }
      );
      setLastUpdatedAt(new Date().toISOString());
    } catch (error) {
      console.error("Failed to fetch events:", error);
      setStatusNotice({
        type: "error",
        message:
          "Unable to reach the server. Showing the latest sample schedule.",
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const sharedHomeProps = useMemo(
    () => ({
      events,
      statusNotice,
      isLoading,
      onRefresh: fetchEvents,
      lastUpdatedAt,
    }),
    [events, statusNotice, isLoading, fetchEvents, lastUpdatedAt]
  );

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home {...sharedHomeProps} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/event/:id" element={<EventDetail />} />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}
