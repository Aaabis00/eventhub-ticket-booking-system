import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import EventDetails from "./pages/EventDetails";
import SeatSelection from "./pages/SeatSelection";
import Payment from "./pages/Payment";
import Ticket from "./pages/Ticket";
import MyTickets from "./pages/MyTickets";
import Profile from "./pages/Profile";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import CreateEvent from "./pages/CreateEvent";
import ManageEvents from "./pages/ManageEvents";
import ViewBookings from "./pages/ViewBookings";
import initializeEvents from "./data/initializeEvents";
import Events from "./pages/Events";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  initializeEvents();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/event-details/:id" element={<EventDetails />} />

        <Route path="/seat-selection" element={<SeatSelection />} />

        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ticket"
          element={
            <ProtectedRoute>
              <Ticket />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mytickets"
          element={
            <ProtectedRoute>
              <MyTickets />
            </ProtectedRoute>
          }
        />

        <Route
    path="/profile"
    element={
        <ProtectedRoute>
            <Profile />
        </ProtectedRoute>
    }
/>

        <Route path="/admin-login" element={<AdminLogin />} />

       <Route
    path="/admin-dashboard"
    element={
        <AdminRoute>
            <AdminDashboard />
        </AdminRoute>
    }
/>

       <Route
    path="/create-event"
    element={
        <AdminRoute>
            <CreateEvent />
        </AdminRoute>
    }
/>

        <Route
    path="/manage-events"
    element={
        <AdminRoute>
            <ManageEvents />
        </AdminRoute>
    }
/>  

       <Route
    path="/view-bookings"
    element={
        <AdminRoute>
            <ViewBookings />
        </AdminRoute>
    }
/>

        <Route path="/events" element={<Events />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
