import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/payment.css";

function Payment() {

    const navigate = useNavigate();

    const booking = JSON.parse(localStorage.getItem("booking"));

    const [paymentMethod, setPaymentMethod] = useState("card");

    const [cardName, setCardName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");

    const [upi, setUpi] = useState("");

    async function payNow() {

        if (paymentMethod === "card") {

            if (
                cardName === "" ||
                cardNumber === "" ||
                expiry === "" ||
                cvv === ""
            ) {

                alert("Please fill all card details");
                return;

            }

        }

        else {

            if (upi === "") {

                alert("Please enter UPI ID");
                return;

            }

        }

  const bookingData = {

    userName: booking.userName,

    userEmail: booking.userEmail,

    eventName: booking.event,

    image: booking.image,

    venue: booking.venue,

    date: booking.date,

    time: booking.time,

    seats: booking.seats,

    ticketCount: booking.ticketCount,

    price: booking.price,

    totalPrice: booking.totalPrice,

    paymentMethod: paymentMethod

};
try {

    const response = await fetch("/api/bookings", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(bookingData)

    });

            const data = await response.json();

            if (response.ok) {

                // Store only current booking for Ticket page
              booking.paymentMethod = paymentMethod;

localStorage.setItem("booking", JSON.stringify(booking));

                alert("Payment Successful");

                navigate("/ticket");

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

            <div className="payment-page">

                <div className="container">

                    <div className="row">

                        {/* LEFT */}

                        <div className="col-lg-7">

                            <div className="payment-card">

                                <h2>Choose Payment Method</h2>

                                <div className="mt-4">

                                    <button
                                        className={
                                            paymentMethod === "card"
                                                ? "btn btn-primary me-3"
                                                : "btn btn-outline-light me-3"
                                        }
                                        onClick={() => setPaymentMethod("card")}
                                    >
                                        Card
                                    </button>

                                    <button
                                        className={
                                            paymentMethod === "upi"
                                                ? "btn btn-primary"
                                                : "btn btn-outline-light"
                                        }
                                        onClick={() => setPaymentMethod("upi")}
                                    >
                                        UPI
                                    </button>

                                </div>

                                {/* CARD */}

                                {paymentMethod === "card" && (

                                    <div className="mt-4">

                                        <input
                                            className="form-control mb-3"
                                            placeholder="Card Holder Name"
                                            value={cardName}
                                            onChange={(e) => setCardName(e.target.value)}
                                        />

                                        <input
                                            className="form-control mb-3"
                                            placeholder="Card Number"
                                            value={cardNumber}
                                            onChange={(e) => setCardNumber(e.target.value)}
                                        />

                                        <div className="row">

                                            <div className="col">

                                                <input
                                                    className="form-control"
                                                    placeholder="MM/YY"
                                                    value={expiry}
                                                    onChange={(e) => setExpiry(e.target.value)}
                                                />

                                            </div>

                                            <div className="col">

                                                <input
                                                    className="form-control"
                                                    placeholder="CVV"
                                                    value={cvv}
                                                    onChange={(e) => setCvv(e.target.value)}
                                                />

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* UPI */}

                                {paymentMethod === "upi" && (

                                    <div className="mt-4">

                                        <h5>Select UPI App</h5>

                                        <div className="d-flex gap-3 mb-4">

                                            <button className="btn btn-outline-light">
                                                Google Pay
                                            </button>

                                            <button className="btn btn-outline-light">
                                                PhonePe
                                            </button>

                                            <button className="btn btn-outline-light">
                                                Paytm
                                            </button>

                                        </div>

                                        <input
                                            className="form-control"
                                            placeholder="Enter UPI ID (example@upi)"
                                            value={upi}
                                            onChange={(e) => setUpi(e.target.value)}
                                        />

                                    </div>

                                )}

                                <button
                                    className="btn btn-success mt-4"
                                    onClick={payNow}
                                >

                                    Pay Now

                                </button>

                            </div>

                        </div>

                        {/* RIGHT */}

                        <div className="col-lg-5">

                            <div className="summary-card">

                                <h3>Booking Summary</h3>

                                <hr />

                                <p><b>Event :</b> {booking.event}</p>

                                <p><b>Tickets :</b> {booking.ticketCount}</p>

                                <p><b>Seats :</b> {booking.seats.join(", ")}</p>

                                <p><b>Price :</b> ₹ {booking.price}</p>

                                <h3 className="mt-4">

                                    Total : ₹ {booking.totalPrice}

                                </h3>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Payment;