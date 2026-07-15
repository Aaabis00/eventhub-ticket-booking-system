import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/upcomingEvents.css";

function UpcomingEvents() {

    const [events, setEvents] = useState([]);

    useEffect(() => {

        async function loadEvents() {

            try {

                const response = await fetch("/api/events");

                const data = await response.json();

                setEvents(data.slice(0, 3));

            }

            catch (err) {

                console.log(err);

            }

        }

        loadEvents();

    }, []);

    return (

        <section className="upcoming-events py-5">

            <div className="container">

                <div className="d-flex justify-content-between align-items-center mb-5">

                    <div>

                        <h2>Upcoming Events</h2>

                        <p className="text-secondary">

                            Don't miss the upcoming events

                        </p>

                    </div>

                    <Link
                        to="/events"
                        className="btn btn-outline-light"
                    >

                        View All

                    </Link>

                </div>

                <div className="row g-4">

                    {events.map((event) => (

                        <div
                            className="col-lg-4 col-md-6"
                            key={event._id}
                        >

                            <div className="upcoming-cards">

                                <div className="events-date">

                                    <h3>

                                        {event.date.split("-")[2] || event.date.split(" ")[0]}

                                    </h3>

                                    <span>

                                        {event.date.split("-")[1] || event.date.split(" ")[1]}

                                    </span>

                                </div>

                                <div className="events-info">

                                    <span className="badge bg-danger mb-2 mt-2">

                                        {event.category}

                                    </span>

                                    <h4>

                                        {event.name}

                                    </h4>

                                    <p>

                                        <i className="fa-solid fa-location-dot me-2"></i>

                                        {event.venue}

                                    </p>

                                    <p>

                                        <i className="fa-solid fa-clock me-2"></i>

                                        {event.time}

                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default UpcomingEvents;