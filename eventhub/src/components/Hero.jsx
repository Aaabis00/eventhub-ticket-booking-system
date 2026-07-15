import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/hero.css";

function Hero() {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  function searchEvent() {
    if (search.trim() === "") {
      navigate("/events");
      return;
    }

    navigate(`/events?search=${search}`);
  }

  return (
    <section className="hero-section">
      <div className="container-fluid ps-5 pe-0">
        <div className="row align-items-center">

          {/* Left Side */}

          <div className="col-lg-5 col-md-12 hero-text">

            <h1>
              Discover & Book
              <br />
              <span>Amazing</span> Events
            </h1>

            <p>
              Music, Sports, Workshops, Conferences and much more.
            </p>

            <div className="search-box">

              <input
                type="text"
                placeholder="Search events, artists or venues..."
                value={search}
                onChange={function (e) {
                  setSearch(e.target.value);
                }}
              />

              <button
                className="btn btn-outline-light ms-3"
                onClick={searchEvent}
              >
                Search
              </button>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-lg-7 col-md-12 p-0">

            <img
              src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1600&auto=format&fit=crop&q=80"
              className="hero-img"
              alt="Concert"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;