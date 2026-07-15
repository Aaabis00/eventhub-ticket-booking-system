import "../styles/whyChoose.css";

function WhyChoose() {
  return (
    <section className="why-choose py-5">

      <div className="container">

        <div className="text-center mb-5">

          <h2>Why Choose EventHub?</h2>

          <p className="text-secondary">
            Experience hassle-free event booking with powerful features.
          </p>

        </div>

        <div className="row g-4">

          <div className="col-lg-3 col-md-6">

            <div className="feature-card text-center">

              <div className="feature-icon">

                <i className="fa-solid fa-shield-halved"></i>

              </div>

              <h4>Secure Booking</h4>

              <p>
                Book tickets safely with secure online payments.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="feature-card text-center">

              <div className="feature-icon">

                <i className="fa-solid fa-qrcode"></i>

              </div>

              <h4>QR Tickets</h4>

              <p>
                Receive instant digital QR tickets after booking.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="feature-card text-center">

              <div className="feature-icon">

                <i className="fa-solid fa-couch"></i>

              </div>

              <h4>Seat Selection</h4>

              <p>
                Choose your preferred seats before making payment.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="feature-card text-center">

              <div className="feature-icon">

                <i className="fa-solid fa-chart-line"></i>

              </div>

              <h4>Admin Dashboard</h4>

              <p>
                Admins can create, manage and monitor all events.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChoose;