// pages/UserDashboard.jsx
import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";
import Topbar from "../components/Navbar";
import EventCard from "../components/EventCard";

const UserDashboard = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axiosInstance.get("/events/getAllEvents");
        setEvents(res.data.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <>
      <Topbar />

      {/* SECTION HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Explore the Upcoming Events</h2>
        
      </div>

      {/* EVENTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </>
  );
};

export default UserDashboard;