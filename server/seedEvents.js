// server/seedEvents.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Event from "./models/Event.js";

dotenv.config();

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/eventbooking";

async function seed() {
  await mongoose.connect(MONGO, {});

  const events = [
    {
      name: "DeepTech Demo Day",
      description: "Showcase of emerging deeptech startups.",
      date: "2025-12-05",
      time: "10:00",
      venue: "CoWork Labs, Bengaluru",
      category: "Startup",
      seats: 50
    },
    {
      name: "AI Hackathon — Bengaluru Edition",
      description: "24-hour hackathon on AI solutions.",
      date: "2025-11-30",
      time: "09:00",
      venue: "Tech Hub, Bengaluru",
      category: "Hackathon",
      seats: 120
    },
    {
      name: "SpaceTech Innovation Challenge",
      description: "Competitions and workshops on space tech.",
      date: "2026-01-15",
      time: "11:00",
      venue: "Aerospace Center, Chennai",
      category: "Hackathon",
      seats: 80
    },
    {
      name: "Founder Networking Meetup",
      description: "Meet founders, investors & mentors.",
      date: "2025-11-25",
      time: "18:30",
      venue: "Startup Cafe, Bengaluru",
      category: "Meetup",
      seats: 40
    },
    {
      name: "Hardware Bootcamp for Students",
      description: "Learn hands-on hardware skills.",
      date: "2025-12-20",
      time: "09:30",
      venue: "Engineering Block A, Chennai",
      category: "Startup",
      seats: 60
    }
  ];

  // optional clear old events
  await Event.deleteMany({});
  await Event.insertMany(events);
  console.log("Events seeded");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
