import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [revenue, setRevenue] = useState(0);

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            // Users
            const usersResponse = await fetch("/api/users");
            const usersData = await usersResponse.json();

            // Events
            const eventsResponse = await fetch("/api/events");
            const eventsData = await eventsResponse.json();

            // Bookings
            const bookingsResponse = await fetch("/api/bookings");
            const bookingsData = await bookingsResponse.json();

            setUsers(usersData);
            setEvents(eventsData);
            setBookings(bookingsData);

            let totalRevenue = 0;

            bookingsData.forEach((booking) => {

                totalRevenue += booking.totalPrice;

            });

            setRevenue(totalRevenue);

        }

        catch (err) {

            console.log(err);

            alert("Unable to Load Dashboard");

        }

    }

    function logout() {

        localStorage.removeItem("admin");

        alert("Admin Logged Out");

        navigate("/");

    }

    return (

        <div className="container mt-5">

            <h1 className="text-center mb-5">

                Admin Dashboard

            </h1>

            <div className="row">

                <div className="col-md-3 mb-4">

                    <div className="card text-center p-4">

                        <h5>Total Users</h5>

                        <h2>{users.length}</h2>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="card text-center p-4">

                        <h5>Total Events</h5>

                        <h2>{events.length}</h2>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="card text-center p-4">

                        <h5>Total Bookings</h5>

                        <h2>{bookings.length}</h2>

                    </div>

                </div>

                <div className="col-md-3 mb-4">

                    <div className="card text-center p-4">

                        <h5>Revenue</h5>

                        <h2>₹ {revenue}</h2>

                    </div>

                </div>

            </div>

            <div className="row mt-4">

                <div className="col-md-4 mb-3">

                    <Link
                        to="/create-event"
                        className="btn btn-primary w-100"
                    >
                        Add Event
                    </Link>

                </div>

                <div className="col-md-4 mb-3">

                    <Link
                        to="/manage-events"
                        className="btn btn-warning w-100"
                    >
                        Manage Events
                    </Link>

                </div>

                <div className="col-md-4 mb-3">

                    <Link
                        to="/view-bookings"
                        className="btn btn-success w-100"
                    >
                        View Bookings
                    </Link>

                </div>

            </div>

            <button
                className="btn btn-danger mt-4"
                onClick={logout}
            >
                Logout
            </button>

        </div>

    );

}

export default AdminDashboard;