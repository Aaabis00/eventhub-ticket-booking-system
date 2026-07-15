import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/myTickets.css";

function MyTickets() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const [myBookings, setMyBookings] = useState([]);

    useEffect(() => {

        loadBookings();

    }, []);

    async function loadBookings() {

        try {

            const response = await fetch("/api/bookings");

            const bookings = await response.json();

            const userBookings = bookings.filter((booking) => {

                return booking.userEmail === currentUser.email;

            });

            setMyBookings(userBookings);

        }

        catch (err) {

            console.log(err);

            alert("Unable to Load Tickets");

        }

    }

    async function cancelTicket(id) {

        const confirmCancel = window.confirm("Are you sure you want to cancel this ticket?");

        if (!confirmCancel) {

            return;

        }

        try {

            const response = await fetch(`/api/bookings/${id}`, {

                method: "DELETE"

            });

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                setMyBookings(myBookings.filter((booking) => booking._id !== id));

            }

            else {

                alert(data.message);

            }

        }

        catch (err) {

            console.log(err);

            alert("Server Error");

        }

    }

    return (

        <>
            <Navbar />

            <div className="mytickets-page">

                <div className="container">

                    <h1 className="text-center mb-5">

                        My Tickets

                    </h1>

                    {

                        myBookings.length === 0 ?

                            <div className="text-center">

                                <h3>No Tickets Booked Yet</h3>

                                <Link
                                    to="/events"
                                    className="btn btn-primary mt-3"
                                >

                                    Explore Events

                                </Link>

                            </div>

                            :

                            <div className="row">

                                {

                                    myBookings.map((booking) => (

                                        <div
                                            className="col-lg-6 mb-4"
                                            key={booking._id}
                                        >

                                            <div className="ticket-history-card">

                                                <img
                                                    src={booking.image}
                                                    alt={booking.eventName}
                                                />

                                                <div className="ticket-content">

                                                    <h3>

                                                        {booking.eventName}

                                                    </h3>

                                                    <p>

                                                        <i className="fa-solid fa-calendar me-2"></i>

                                                        {booking.date}

                                                    </p>

                                                    <p>

                                                        <i className="fa-solid fa-location-dot me-2"></i>

                                                        {booking.venue}

                                                    </p>

                                                    <p>

                                                        <i className="fa-solid fa-couch me-2"></i>

                                                        {booking.seats.join(", ")}

                                                    </p>

                                                    <p>

                                                        <i className="fa-solid fa-credit-card me-2"></i>

                                                        {booking.paymentMethod.toUpperCase()}

                                                    </p>

                                                    <h4>

                                                        ₹ {booking.totalPrice}

                                                    </h4>

                                                    <span className="badge bg-success">

                                                        Confirmed

                                                    </span>

                                                    <button
                                                        className="btn btn-danger w-100 mt-3"
                                                        onClick={() => cancelTicket(booking._id)}
                                                    >

                                                        Cancel Ticket

                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    ))

                                }

                            </div>

                    }

                </div>

            </div>

            <Footer />

        </>

    );

}

export default MyTickets;