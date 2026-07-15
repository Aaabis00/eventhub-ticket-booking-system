import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const admin = localStorage.getItem("admin");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">

      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          <i className="fa-solid fa-calendar-days logo-icon me-2"></i>
          EventHub
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-between"
          id="navbarNav"
        >

          {/* Center Menu */}

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/events">
                Events
              </Link>
            </li>

            {currentUser && (
              <li className="nav-item">
                <Link className="nav-link" to="/mytickets">
                  My Tickets
                </Link>
              </li>
            )}

          </ul>

          {/* Right Side */}

          <div className="d-flex align-items-center gap-2">

            <button className="icon-btn">
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>

            <button className="icon-btn position-relative">

              <i className="fa-solid fa-bell"></i>

              <span className="badge bg-danger notification-badge">
                2
              </span>

            </button>

            {currentUser && (
              <Link to="/profile" className="icon-btn">
                <i className="fa-solid fa-user"></i>
              </Link>
            )}

            {!currentUser && !admin && (
              <>
                <Link className="btn btn-outline-light" to="/login">
                  Login
                </Link>

                <Link className="btn btn-outline-light" to="/signup ">
                  Sign Up
                </Link>

                <Link className="btn btn-outline-light" to="/admin-login ">
                  Admin
                </Link>
              </>
            )}

            {currentUser && (
              <button
                className="btn btn-danger"
                onClick={() => {
                  localStorage.removeItem("currentUser");
                  window.location.href = "/";
                }}
              >
                Logout
              </button>
            )}

            {admin && (
              <>
                <Link
                  className="btn btn-purple"
                  to="/admin-dashboard"
                >
                  Dashboard
                </Link>

                <button
                  className="btn btn-danger"
                  onClick={() => {
                    localStorage.removeItem("admin");
                    window.location.href = "/";
                  }}
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;