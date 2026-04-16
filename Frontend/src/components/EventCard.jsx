
import { Button, LinearProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";

const EventCard = ({ event }) => {
  const navigate = useNavigate();


  const percent = (event.registrationsCount / event.totalSeats) * 100;


  const formattedDate = new Date(event.date).toLocaleDateString();

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
      
    
      <img
        src={event.image || "https://via.placeholder.com/400x300"}
        alt="event"
        className="w-full h-40 sm:h-48 object-cover"
      />

      <div className="p-4 flex flex-col flex-grow">
        
        {/* Category */}
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full w-fit">
          {event.category}
        </span>

        {/* Title */}
        <h2 className="font-bold text-base md:text-lg mt-2">
          {event.title}
        </h2>

        {/* Date + Time + Location */}
        <p className="text-xs md:text-sm text-gray-500">
          {formattedDate} • {event.time} • {event.location}
        </p>

        {/* Description */}
        <p className="text-gray-500 text-xs md:text-sm mt-2 flex-grow line-clamp-2">
          {event.description}
        </p>

        {/* Seats / Progress */}
        <div className="mt-3">
          <LinearProgress variant="determinate" value={percent} />
          <p className="text-xs text-gray-500 mt-1">
            {event.totalSeats - event.availableSeats} / {event.totalSeats} seats filled
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Button
            fullWidth
            variant="outlined"
            onClick={() => navigate(`/event/${event._id}`)}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;

