import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/ticket.css";

function Ticket() {
  const booking = JSON.parse(localStorage.getItem("booking"));

  if (!booking) {
    return (
      <>
        <Navbar />
        <div className="ticket-page">
          <div className="container text-center">
            <h2>No Ticket Found</h2>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="ticket-page">

        <div className="container">

          <div className="ticket-card">

            <div className="ticket-header">

              <h2>  <i className="fa-solid fa-ticket me-2"></i> EventHub Ticket</h2>

              <span className="badge bg-success">
                Booking Confirmed
              </span>

            </div>

            <hr />

            <div className="row">

              <div className="col-lg-4">

                <img
                  src={booking.image}
                  alt={booking.event}
                  className="ticket-image"
                />

              </div>

              <div className="col-lg-8">

                <h2>{booking.event}</h2>

                <br />

                <p>
                  <strong>Name :</strong> {booking.userName}
                </p>

                <p>
                  <strong>Email :</strong> {booking.userEmail}
                </p>

                <p>
                  <strong>Date :</strong> {booking.date}
                </p>

                <p>
                  <strong>Time :</strong> {booking.time}
                </p>

                <p>
                  <strong>Venue :</strong> {booking.venue}
                </p>

                <p>
                  <strong>Seats :</strong> {booking.seats.join(", ")}
                </p>

                <p>
                  <strong>Tickets :</strong> {booking.ticketCount}
                </p>

                <p>
  <strong>Payment Method :</strong>{" "}
  {booking.paymentMethod
    ? booking.paymentMethod.toUpperCase()
    : "N/A"}
</p>

                <h3 className="ticket-price">
                  ₹ {booking.totalPrice}
                </h3>

              </div>

            </div>

            <hr />

            <div className="alert alert-success text-center">

              <h4>  <i className="fa-solid fa-circle-check me-2"></i> Booking Successful!</h4>

              <p className="mb-0 text-dark">
                Please carry a valid ID proof while attending the event.
              </p>

            </div>

            <div className="text-center mt-4">

              <Link
                to="/mytickets"
                className="btn btn-primary me-3"
              >
                My Tickets
              </Link>

              <Link
                to="/"
                className="btn btn-success mt-4"
              >
                Back To Home
              </Link>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Ticket;