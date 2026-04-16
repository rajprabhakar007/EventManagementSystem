
// components/Sidebar.jsx
import { Drawer, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Dashboard,
  Search,
  Add,
  ConfirmationNumber,
} from "@mui/icons-material";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const menuConfig = {
  user: [
    { label: "Dashboard", icon: <Dashboard />, path: "/dashboard" },
    { label: "Discover Events", icon: <Search />, path: "/discoverEvents" },
    { label: "My Bookings", icon: <ConfirmationNumber />, path: "/myBookings" },
  ],
  organizer: [
    { label: "Dashboard", icon: <Dashboard />, path: "/organizer" },
    { label: "Create Event", icon: <Add />, path: "/createEvent" },
  ],
};

const SidebarContent = ({ role = "user", onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth(); 

  const menuItems = menuConfig[user?.role || role] || [];

  const handleClick = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  
  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    try {
      await logout();
      navigate("/landingPage");
    } catch (err) {
      console.log(err);
      alert("Logout failed");
    }
  };

  return (
    <div className="h-screen w-64 bg-white border-r flex flex-col justify-between">
      
      {/* TOP */}
      <div>
        <h1 className="text-xl font-bold text-blue-500 p-4">
          EventFlow
        </h1>

        <div className="px-2 space-y-2">
          <p className="text-gray-400 text-xs px-2">MENU</p>

          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <div
                key={index}
                onClick={() => handleClick(item.path)}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600"
                    : "hover:bg-gray-100"
                }`}
              >
                {item.icon}
                {item.label}
              </div>
            );
          })}
        </div>
      </div>

      {/* PROFILE + LOGOUT */}
      <div className="p-4 border-t space-y-3">
        
        <div className="flex items-center gap-3">
          <img
            src={`https://ui-avatars.com/api/?name=${user?.name || "User"}`}
            className="rounded-full w-10 h-10"
            alt="profile"
          />
          <div>
            <p className="font-semibold">
              {user?.name || "User"}
            </p>
            <p className="text-sm text-gray-400 capitalize">
              {user?.role || role}
            </p>
          </div>
        </div>

        
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

const Sidebar = ({ role }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* MOBILE BUTTON */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <IconButton
          onClick={() => setOpen(true)}
          className="bg-white shadow"
        >
          <MenuIcon />
        </IconButton>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block fixed top-0 left-0 z-40">
        <SidebarContent role={role} />
      </div>

      {/* MOBILE DRAWER */}
      <Drawer open={open} onClose={() => setOpen(false)}>
        <SidebarContent role={role} onClose={() => setOpen(false)} />
      </Drawer>
    </>
  );
};

export default Sidebar;

