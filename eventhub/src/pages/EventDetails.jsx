import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/eventDetails.css";

function EventDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [event, setEvent] = useState(null);

    const [ticketCount, setTicketCount] = useState(1);

    useEffect(() => {

        async function getEvent() {

            try {

                const response = await fetch("/api/events");

                const events = await response.json();

                const selectedEvent = events.find(item => item._id === id);

                setEvent(selectedEvent);

            }

            catch (err) {

                console.log(err);

            }

        }

        getEvent();

    }, [id]);

    if (!event) {

        return <h2 className="text-center mt-5">Loading...</h2>;

    }

    const totalPrice = ticketCount * Number(event.price);

    function continueBooking() {

        const currentUser = JSON.parse(localStorage.getItem("currentUser"));

        if (!currentUser) {

            alert("Please Login First");

            navigate("/login");

            return;

        }

        const booking = {

            userName: currentUser.name,

            userEmail: currentUser.email,

            event: event.name,

            image: event.image,

            category: event.category,

            venue: event.venue,

            date: event.date,

            time: event.time,

            ticketCount,

            price: event.price,

            totalPrice

        };

        localStorage.setItem("booking", JSON.stringify(booking));

        navigate("/seat-selection");

    }

    return (

        <>

            <Navbar />

            <section className="event-details-page">

                <div className="container">

                    <div className="row align-items-center">

                        <div className="col-lg-6">

                            <img
                                src={event.image}
                                alt={event.name}
                                className="event-banner"
                            />

                        </div>

                        <div className="col-lg-6">

                            <h1>{event.name}</h1>

                            <span className="badge bg-primary mb-3">

                                {event.category}

                            </span>

                            <p>

                                <i className="fa-solid fa-calendar me-2"></i>

                                {event.date}

                            </p>

                            <p>

                                <i className="fa-solid fa-clock me-2"></i>

                                {event.time}

                            </p>

                            <p>

                                <i className="fa-solid fa-location-dot me-2"></i>

                                {event.venue}

                            </p>

                            <h3 className="price">

                                ₹ {event.price}

                            </h3>

                            <hr />

                            <h5>Select Tickets</h5>

                            <div className="ticket-box">

                                <button
                                    className="btn btn-danger"
                                    onClick={() => {

                                        if (ticketCount > 1) {

                                            setTicketCount(ticketCount - 1);

                                        }

                                    }}
                                >

                                    -

                                </button>

                                <h4>{ticketCount}</h4>

                                <button
                                    className="btn btn-success"
                                    onClick={() => {

                                        if (ticketCount < 6) {

                                            setTicketCount(ticketCount + 1);

                                        }

                                    }}
                                >

                                    +

                                </button>

                            </div>

                            <h2 className="mt-4">

                                Total : ₹ {totalPrice}

                            </h2>

                            <button
                                className="btn btn-primary btn-lg mt-3"
                                onClick={continueBooking}
                            >

                                Continue Booking

                            </button>

                        </div>

                    </div>

                </div>

            </section>

            <Footer />

        </>

    );

}

export default EventDetails;