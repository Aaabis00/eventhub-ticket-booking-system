import "../styles/howItWorks.css";

function HowItWorks() {
  return (
    <section className="How-it-works py-5">

      <div className="container">

        <h2 className="text-center mb-3">
          How It Works
        </h2>

        <p className="text-center text-secondary mb-5">
          Book your favorite event in just a few simple steps
        </p>

        <div className="row g-4">

          <div className="col-lg-3 col-md-6">

            <div className="work-card text-center">

              <div className="icon-box">

                <i className="fa-solid fa-magnifying-glass"></i>

              </div>

              <h4>Search Events</h4>

              <p>
                Browse concerts, sports, workshops and conferences.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="work-card text-center">

              <div className="icon-box">

                <i className="fa-solid fa-ticket"></i>

              </div>

              <h4>Book Tickets</h4>

              <p>
                Reserve your favorite event instantly.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="work-card text-center">

              <div className="icon-box">

                <i className="fa-solid fa-qrcode"></i>

              </div>

              <h4>Get QR Ticket</h4>

              <p>
                Receive a secure QR ticket immediately.
              </p>

            </div>

          </div>

          <div className="col-lg-3 col-md-6">

            <div className="work-card text-center">

              <div className="icon-box">

                <i className="fa-solid fa-door-open"></i>

              </div>

              <h4>Enjoy Event</h4>

              <p>
                Scan your QR code and enjoy your event.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;