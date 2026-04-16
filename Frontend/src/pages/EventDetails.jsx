
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [attendees, setAttendees] = useState([]);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await axiosInstance.get(`/events/${id}`);

      setEvent(res.data.event);
      setAttendees(res.data.attendees || []);

      const already = res.data.attendees?.some(
        (a) => a.email === user?.email
      );

      setIsRegistered(already);

    } catch (err) {
      console.log(err);
    }
  };


  const handleRegister = async () => {
    try {
      await axiosInstance.post(`/events/${id}/register`);

      setIsRegistered(true);
      fetchEvent();

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Error");
    }
  };

 
  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this event?");
    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(`/events/delete/${id}`);

      alert("Event deleted successfully");
      navigate("/organizer"); // redirect after delete

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (!event) return <div className="p-6">Loading...</div>;

  const percent =
    ((event.totalSeats - event.availableSeats) / event.totalSeats) * 100;

  return (
    <div className="p-4 sm:p-6 w-full max-w-6xl mx-auto">

      
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Event Details</h1>
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
        >
          ← Back
        </button>
      </div>

   
      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">

     
        <img
          src={event.image}
          alt="event"
          className="w-full h-64 sm:h-80 md:h-96 object-cover"
        />

       
        {user?.role === "organizer" && (
          <div className="flex justify-end px-4 pt-3">
            <button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
            >
              Delete Event
            </button>
          </div>
        )}

        <div className="p-4 sm:p-6 space-y-4">

          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
            {event.category || "General"}
          </span>

          <h2 className="text-xl sm:text-2xl font-semibold">
            {event.title}
          </h2>

          <p className="text-gray-600 text-sm sm:text-base">
            {event.description}
          </p>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-700">
            <p>
              <strong>Date:</strong>{" "}
              {new Date(event.date).toLocaleString()}
            </p>
            <p>
              <strong>Location:</strong> {event.location}
            </p>
            <p>
              <strong>Price:</strong> ₹{event.price}
            </p>
          </div>

          
          <div>
            <p className="text-sm mb-1">
              {event.totalSeats - event.availableSeats} /{" "}
              {event.totalSeats} seats filled
            </p>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      
      {user?.role === "organizer" ? (

        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">
            Registered Users ({attendees.length})
          </h2>

          {attendees.length === 0 ? (
            <p className="text-gray-500">No registrations yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="py-2">Name</th>
                    <th>Email</th>
                    <th>Booked At</th>
                  </tr>
                </thead>

                <tbody>
                  {attendees.map((user, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-2">{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        {new Date(user.bookedAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      ) : (

        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 flex flex-col items-center text-center gap-4">

          <h2 className="text-lg sm:text-xl font-semibold">
            Reserve Your Spot 🎟️
          </h2>

          <p className="text-gray-500 text-sm">
            Limited seats available. Book now before it’s full!
          </p>

          <button
            onClick={handleRegister}
            disabled={isRegistered || event.availableSeats === 0}
            className={`px-6 py-3 rounded-full text-white w-full sm:w-auto transition ${
              isRegistered
                ? "bg-green-500 cursor-not-allowed"
                : event.availableSeats === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {isRegistered
              ? "Registered"
              : event.availableSeats === 0
              ? "Event Full"
              : "Book Slot"}
          </button>

        </div>

      )}
    </div>
  );
};

export default EventDetails;

