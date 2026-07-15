import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/events.css";

function Events() {

    const [events, setEvents] = useState([]);

    const [searchParams] = useSearchParams();

    useEffect(() => {

        async function getEvents() {

            try {

                const response = await fetch("/api/events")

                const allEvents = await response.json();

                const search = searchParams.get("search");

                if (!search) {

                    setEvents(allEvents);

                    return;

                }

                const filteredEvents = allEvents.filter((event) =>

                    event.name.toLowerCase().includes(search.toLowerCase()) ||

                    event.category.toLowerCase().includes(search.toLowerCase()) ||

                    event.venue.toLowerCase().includes(search.toLowerCase())

                );

                setEvents(filteredEvents);

            }

            catch (err) {

                console.log(err);

                alert("Unable to Load Events");

            }

        }

        getEvents();

    }, [searchParams]);

    return (

        <>

            <Navbar />

            <section className="events-page">

                <div className="container">

                    <div className="text-center mb-5">

                        <h1>Explore Events</h1>

                        <p className="text-secondary">

                            Discover concerts, sports, workshops and conferences.

                        </p>

                    </div>

                    <div className="row g-4">

                        {events.map((event) => (

                            <div
                                className="col-lg-4 col-md-6"
                                key={event._id}
                            >

                                <div className="card event-card">

                                    <div className="card-image">

                                        <img
                                            src={event.image}
                                            alt={event.name}
                                        />

                                        <span className="category">

                                            {event.category}

                                        </span>

                                    </div>

                                    <div className="card-body">

                                        <h4>

                                            {event.name}

                                        </h4>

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

                                        <div className="d-flex justify-content-between align-items-center">

                                            <h3 className="price">

                                                ₹ {event.price}

                                            </h3>

                                            <Link
                                                to={`/event-details/${event._id}`}
                                                className="btn book-btn"
                                            >

                                                Book Now

                                            </Link>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            <Footer />

        </>

    );

}

export default Events;