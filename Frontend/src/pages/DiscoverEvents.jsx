// pages/DiscoverEvents.jsx
import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";
import EventCard from "../components/EventCard";
import { Search } from "@mui/icons-material";

const categories = [
  "All",
  "Technology",
  "Creative",
  "Food & Drink",
  "Business",
  "Sports",
  "Wellness",
];

const DiscoverEvents = () => {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchEvents = async () => {
      const res = await axiosInstance.get("/events/getAllEvents");
      setEvents(res.data.data || []);
      setFiltered(res.data.data || []);
    };
    fetchEvents();
  }, []);


  useEffect(() => {
    if (!search.trim()) {
      setSuggestions([]);
      return;
    }

    const matches = events
      .filter((e) =>
        e.title.toLowerCase().includes(search.toLowerCase())
      )
      .slice(0, 5); // limit suggestions

    setSuggestions(matches);
  }, [search, events]);


  const handleSearch = () => {
    let temp = [...events];

    if (activeCategory !== "All") {
      temp = temp.filter(
        (e) => e.category === activeCategory
      );
    }

    if (search.trim()) {
      temp = temp.filter(
        (e) =>
          e.title.toLowerCase().includes(search.toLowerCase()) ||
          e.location.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(temp);
    setSuggestions([]); // hide suggestions after search
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">
          Discover Events
        </h1>
        <p className="text-gray-500">
          Find amazing experiences happening around you.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="relative bg-gray-100 rounded-2xl p-3 flex items-center gap-3">

        {/* INPUT */}
        <div className="flex items-center gap-2 flex-1 bg-white px-4 py-3 rounded-xl">
          <Search />
          <input
            type="text"
            placeholder="Search by name, location or keyword..."
            className="w-full outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl cursor-pointer "
        >
          Search
        </button>

        
        {suggestions.length > 0 && (
          <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-lg z-50">

            {suggestions.map((item) => (
              <div
                key={item._id}
                onClick={() => {
                  setSearch(item.title);
                  setSuggestions([]);
                }}
                className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-sm"
              >
                {item.title}
              </div>
            ))}

          </div>
        )}
      </div>

      
      <div className="flex gap-3 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm ${
              activeCategory === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      
      <p className="text-sm text-gray-500">
        SHOWING {filtered.length} EVENTS
      </p>

      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {filtered.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default DiscoverEvents;