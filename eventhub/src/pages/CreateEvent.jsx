import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [venue, setVenue] = useState("");
    const [price, setPrice] = useState("");
    const [seats, setSeats] = useState("");
    const [image, setImage] = useState("");

    async function addEvent(e) {

        e.preventDefault();

        if (
            name === "" ||
            category === "" ||
            date === "" ||
            time === "" ||
            venue === "" ||
            price === "" ||
            seats === "" ||
            image === ""
        ) {

            alert("Please fill all fields");
            return;

        }

        try {

            const response = await fetch("/api/events", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name,
                    category,
                    date,
                    time,
                    venue,
                    organizer: "EventHub",
                    price: Number(price),
                    seats: Number(seats),
                    image

                })

            });

            const data = await response.json();

            if (response.ok) {

                alert("Event Added Successfully");

                navigate("/admin-dashboard");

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

            <div className="card p-4">

                <h2 className="mb-4">

                    Add Event

                </h2>

                <form onSubmit={addEvent}>

                    <input
                        className="form-control mb-3"
                        placeholder="Event Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />

                    <input
                        type="date"
                        className="form-control mb-3"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />

                    <input
                        type="time"
                        className="form-control mb-3"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Venue"
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                    />

                    <input
                        type="number"
                        className="form-control mb-3"
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />

                    <input
                        type="number"
                        className="form-control mb-3"
                        placeholder="Seats"
                        value={seats}
                        onChange={(e) => setSeats(e.target.value)}
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Image URL"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                    />

                    <button className="btn btn-primary">

                        Add Event

                    </button>

                </form>

            </div>

        </div>

    );

}

export default CreateEvent;