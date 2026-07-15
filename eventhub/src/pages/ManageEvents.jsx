import { useEffect, useState } from "react";

function ManageEvents() {

    const [events, setEvents] = useState([]);

    useEffect(() => {

        loadEvents();

    }, []);

    async function loadEvents() {

        try {

            const response = await fetch("/api/events");

            const data = await response.json();

            setEvents(data);

        }

        catch (err) {

            console.log(err);

            alert("Unable to Load Events");

        }

    }

    async function deleteEvent(id) {

        const confirmDelete = window.confirm("Delete this event?");

        if (!confirmDelete) {

            return;

        }

        try {

            const response = await fetch(`/api/events/${id}`, {

                method: "DELETE"

            });

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                loadEvents();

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

        <div className="container mt-5">

            <h1 className="text-center mb-5">

                Manage Events

            </h1>

            <div className="row">

                {

                    events.map((event) => (

                        <div
                            className="col-lg-4 mb-4"
                            key={event._id}
                        >

                            <div className="card h-100">

                                <img
                                    src={event.image}
                                    className="card-img-top"
                                    alt={event.name}
                                    height="220"
                                />

                                <div className="card-body">

                                    <h4>

                                        {event.name}

                                    </h4>

                                    <p>

                                        {event.category}

                                    </p>

                                    <p>

                                        ₹ {event.price}

                                    </p>

                                    <button
                                        className="btn btn-danger w-100"
                                        onClick={() => deleteEvent(event._id)}
                                    >

                                        Delete Event

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default ManageEvents;