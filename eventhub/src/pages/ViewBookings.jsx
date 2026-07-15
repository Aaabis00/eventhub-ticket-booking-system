import { useEffect, useState } from "react";

function ViewBookings() {

    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        loadBookings();

    }, []);

    async function loadBookings() {

        try {

            const response = await fetch("/api/bookings");

            const data = await response.json();

            setBookings(data);

        }

        catch (err) {

            console.log(err);

            alert("Unable to Load Bookings");

        }

    }

    return (

        <div className="container mt-5">

            <h1 className="mb-4">

                View Bookings

            </h1>

            {

                bookings.length === 0 ?

                    <h3>No Bookings</h3>

                    :

                    bookings.map((ticket) => (

                        <div
                            className="card p-3 mb-4"
                            key={ticket._id}
                        >

                            <h3>{ticket.eventName}</h3>

                            <p>

                                <strong>Name :</strong> {ticket.userName}

                            </p>

                            <p>

                                <strong>Email :</strong> {ticket.userEmail}

                            </p>

                            <p>

                                <strong>Venue :</strong> {ticket.venue}

                            </p>

                            <p>

                                <strong>Date :</strong> {ticket.date}

                            </p>

                            <p>

                                <strong>Time :</strong> {ticket.time}

                            </p>

                            <p>

                                <strong>Seats :</strong> {ticket.seats.join(", ")}

                            </p>

                            <p>

                                <strong>Tickets :</strong> {ticket.ticketCount}

                            </p>

                            <p>

                                <strong>Payment :</strong> {ticket.paymentMethod.toUpperCase()}

                            </p>

                            <h4>

                                ₹ {ticket.totalPrice}

                            </h4>

                        </div>

                    ))

            }

        </div>

    );

}

export default ViewBookings;