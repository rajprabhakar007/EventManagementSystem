// components/Navbar.jsx
import { useAuth } from "../context/AuthContext";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";

const Topbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">

      {/* LEFT SIDE */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">
          Hey, {user?.name || "User"} 
        </h1>
        <p className="text-gray-500 text-sm md:text-base">
          Ready to find your next favorite event?
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex gap-3 w-full sm:w-auto">

        

        {/* CREATE BUTTON (ONLY FOR ORGANIZER) */}
        {user?.role === "organizer" && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate("/createEvent")}
            sx={{
              borderRadius: "999px",
              textTransform: "none",
              height: "44px",
            }}
            className="w-full sm:w-auto"
          >
            Create Event
          </Button>
        )}

      </div>
    </div>
  );
};

export default Topbar;