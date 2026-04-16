import { useEffect, useState } from "react";
import Topbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import EventCard from "../components/EventCard";
import axiosInstance from "../api/axios";

import {
  CalendarMonth,
  People,
  TrendingUp,
  Star,
} from "@mui/icons-material";

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axiosInstance.get("/events/getMyEvents");
        setEvents(res.data.data || []);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const totalEvents = events.length;

  return (
    <>
      <Topbar />

      {loading ? (
        <div className="text-center mt-10 text-gray-500">
          Loading your events...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-6">
            <StatCard title="Total Managed" value={totalEvents} icon={<CalendarMonth />} />
            <StatCard title="Avg. Occupancy" value="74%" icon={<TrendingUp />} />
            <StatCard title="AI Score" value="9.4" icon={<Star />} />
          </div>

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg md:text-xl font-bold">
              Your Managed Events
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {events.length > 0 ? (
              events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))
            ) : (
              <p className="text-gray-500">No events found</p>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default OrganizerDashboard;