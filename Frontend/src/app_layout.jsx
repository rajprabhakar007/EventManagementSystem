import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import { useAuth } from "./context/AuthContext";

export default function AppLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex">
      
      {/* SIDEBAR */}
      <Sidebar role={user?.role} />

      {/* MAIN CONTENT */}
      <div className="flex-1 md:ml-64 p-4 bg-gray-100 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
}