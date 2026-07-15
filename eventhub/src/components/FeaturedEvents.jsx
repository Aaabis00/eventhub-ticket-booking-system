import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/featured.css";

function FeaturedEvents() {

    const [events, setEvents] = useState([]);

    useEffect(() => {

        async function loadEvents() {

            try {

                const response = await fetch("/api/events");

                const data = await response.json();

                setEvents(data.slice(0, 6));

            }

            catch (err) {

                console.log(err);

            }

        }

        loadEvents();

    }, []);

    return (

        <section className="featured-events">

            <div className="container">

                <div className="featured-heading">

                    <div>

                        <h2>Featured Events</h2>

                        <p>Book the hottest events happening near you.</p>

                    </div>

                    <Link
                        to="/events"
                        className="view-btn"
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

                            <div className="featured-card">

                                <div className="featured-image">

                                    <img
                                        src={event.image}
                                        alt={event.name}
                                    />

                                    <span className="category">

                                        {event.category}

                                    </span>

                                    <button className="heart">

                                        <i className="fa-regular fa-heart"></i>

                                    </button>

                                </div>

                                <div className="featured-content">

                                    <h3>{event.name}</h3>

                                    <div className="event-details">

                                        <p>

                                            <i className="fa-solid fa-calendar-days"></i>

                                            {event.date}

                                        </p>

                                        <p>

                                            <i className="fa-solid fa-location-dot"></i>

                                            {event.venue}

                                        </p>

                                    </div>

                                    <div className="bottom">

                                        <div>

                                            <small>Starting From</small>

                                            <h4>₹ {event.price}</h4>

                                        </div>

                                        <Link
                                            to={`/event-details/${event._id}`}
                                            className="book-btn"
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

    );

}

export default FeaturedEvents;