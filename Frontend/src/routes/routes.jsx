import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import AppLayout from "../app_layout.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import OrganizerDashboard from "../pages/OrganizerDashboard.jsx";
import UserDashboard from "../pages/UserDashboard.jsx";
import CreateEvent from "../pages/CreateEvent.jsx";
import EventDetails from "../pages/EventDetails.jsx";
import DiscoverEvents from "../pages/DiscoverEvents.jsx";
import RoleRedirect from "../components/RoleRedirect.jsx";
import MyBookings from "../pages/MyBookings.jsx";
import LandingPage from "../pages/LandingPage.jsx";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [

      // ✅ PUBLIC ROUTES
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "landingPage", element: <LandingPage /> },

      // ✅ PROTECTED / LAYOUT ROUTES
      {
        element: (
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <RoleRedirect /> }, // default
          { path: "dashboard", element: <UserDashboard /> },
          { path: "organizer", element: <OrganizerDashboard /> },
          { path: "createEvent", element: <CreateEvent /> },
          { path: "event/:id", element: <EventDetails /> },
          { path: "discoverEvents", element: <DiscoverEvents /> },
          { path: "myBookings", element: <MyBookings /> },
          
        ],
      },
    ],
  },
]);