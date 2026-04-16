import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

const MyBookings = () => {
  const { loading } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [cancelLoading, setCancelLoading] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await axiosInstance.get("/bookings/my");
      setRegistrations(res.data.registrations);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      setCancelLoading(id);

      await axiosInstance.delete(`/bookings/cancel/${id}`);

      // 🔥 remove from UI
      setRegistrations((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert("Cancel failed");
    } finally {
      setCancelLoading(null);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-4 sm:p-6">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

      {registrations.length === 0 ? (
        <p className="text-gray-500">No bookings yet</p>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => {
            const event = reg.event;

            return (
              <div
                key={reg._id}
                className="flex flex-col sm:flex-row gap-4 bg-white shadow rounded-xl p-4"
              >
                {/* IMAGE */}
                <img
                  src={event.image}
                  alt="event"
                  className="w-full sm:w-40 h-32 object-cover rounded-lg"
                />

                {/* DETAILS */}
                <div className="flex-1 space-y-2">
                  <h2 className="text-lg font-semibold">{event.title}</h2>

                  <p className="text-sm text-gray-500">
                    📅 {new Date(event.date).toLocaleDateString()} | ⏰{" "}
                    {new Date(event.date).toLocaleTimeString()}
                  </p>

                  <p className="text-sm text-gray-500">
                    📍 {event.location}
                  </p>

                  <p className="text-sm text-gray-600 line-clamp-2">
                    {event.description}
                  </p>

                  <p className="text-xs text-gray-400">
                    Booked on:{" "}
                    {new Date(reg.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* ACTION */}
                <div className="flex items-center">
                  <button
                    onClick={() => handleCancel(reg._id)}
                    disabled={cancelLoading === reg._id}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
                  >
                    {cancelLoading === reg._id
                      ? "Cancelling..."
                      : "Cancel"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;