
import React from "react";
import { CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate(); 

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-4 bg-white shadow-sm">
        
        {/* LOGO */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")} 
        >
          <div className="bg-blue-500 p-2 rounded-xl text-white">
            <CalendarDays size={20} />
          </div>
          <h1 className="text-xl font-semibold text-blue-500">
            EventFlow
          </h1>
        </div>

        {/* LINKS */}
        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <span className="hover:text-blue-500 cursor-pointer">Features</span>
          <span className="hover:text-blue-500 cursor-pointer">Solutions</span>
          <span
            className="hover:text-blue-500 cursor-pointer"
            onClick={() => navigate("/login")} 
          >
            Browse Events
          </span>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/login")} 
            className="text-gray-600 hover:text-blue-500"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")} 
            className="bg-blue-500 text-white px-5 py-2 rounded-full hover:bg-blue-600 transition"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center text-center px-6 py-20 md:py-28">

        {/* BADGE */}
        <div className="flex items-center gap-2 border px-4 py-1 rounded-full text-blue-500 text-sm mb-6 bg-white shadow-sm">
          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          NEXT-GEN EVENT MANAGEMENT
        </div>

        {/* HEADING */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight max-w-4xl">
          Bring Your{" "}
          <span className="text-blue-500 italic">Community</span>{" "}
          Together with Seamless Events
        </h1>

        {/* SUBTEXT */}
        <p className="text-gray-500 mt-6 max-w-2xl text-base md:text-lg">
          The all-in-one platform for organizers to create and for attendees to
          discover. Powered by AI to make every detail perfect.
        </p>

        {/* CTA BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => navigate("/register")} 
            className="bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition"
          >
            Get Started
          </button>

          <button
            onClick={() => navigate("/login")} 
            className="border px-6 py-3 rounded-full hover:bg-gray-100 transition"
          >
            Explore Events
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-16 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Create Events</h3>
          <p className="text-gray-500 text-sm">
            Easily create and manage events with powerful tools.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Smart Discovery</h3>
          <p className="text-gray-500 text-sm">
            Find events tailored to your interests.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Real-time Analytics</h3>
          <p className="text-gray-500 text-sm">
            Track registrations and engagement instantly.
          </p>
        </div>

      </section>

    </div>
  );
};

export default LandingPage;

