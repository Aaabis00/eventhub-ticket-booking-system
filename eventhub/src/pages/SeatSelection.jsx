import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/seatSelection.css";

function SeatSelection() {
  const navigate = useNavigate();

  const booking = JSON.parse(localStorage.getItem("booking"));

  const [selectedSeats, setSelectedSeats] = useState([]);

  const seats = [
    "A1","A2","A3","A4","A5",
    "B1","B2","B3","B4","B5",
    "C1","C2","C3","C4","C5"
  ];

  function selectSeat(seat) {

    if (selectedSeats.includes(seat)) {

      setSelectedSeats(
        selectedSeats.filter(function(item){
          return item !== seat;
        })
      );

      return;
    }

    if (selectedSeats.length >= booking.ticketCount) {

      alert(
        "You can only select " +
        booking.ticketCount +
        " seat(s)"
      );

      return;
    }

    setSelectedSeats([...selectedSeats, seat]);
  }

  function continuePayment() {

    if (selectedSeats.length !== booking.ticketCount) {

      alert(
        "Please select " +
        booking.ticketCount +
        " seat(s)"
      );

      return;
    }

    booking.seats = selectedSeats;

    localStorage.setItem(
      "booking",
      JSON.stringify(booking)
    );

    navigate("/payment");
  }

  return (
    <>
      <Navbar />

      <div className="seat-page">

        <div className="container">

          <h1 className="text-center mb-4">

            Select Your Seats

          </h1>

          <div className="screen">

            SCREEN

          </div>

          <div className="seat-grid">

            {seats.map(function(seat){

              return (

                <button

                  key={seat}

                  className={
                    selectedSeats.includes(seat)
                    ? "seat selected"
                    : "seat"
                  }

                  onClick={function(){

                    selectSeat(seat);

                  }}

                >

                  {seat}

                </button>

              );

            })}

          </div>

          <div className="booking-summary">

            <h4>

              Selected Seats

            </h4>

            <p>

              {selectedSeats.length === 0
                ? "No Seat Selected"
                : selectedSeats.join(", ")}

            </p>

            <h5>

              Total Seats :

              {" "}

              {selectedSeats.length}

              /

              {booking.ticketCount}

            </h5>

            <button

              className="btn btn-primary mt-3"

              onClick={continuePayment}

            >

              Continue To Payment

            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default SeatSelection;