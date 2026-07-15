import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/profile.css";

function Profile() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    navigate("/login");
    return null;
  }

  function logout() {

    localStorage.removeItem("currentUser");

    alert("Logged Out Successfully");

    navigate("/");

  }

  return (
    <>
      <Navbar />

      <div className="profile-page">

        <div className="container">

          <div className="profile-card">

            <div className="profile-image">

              <i className="fa-solid fa-user"></i>

            </div>

            <h2>{user.name}</h2>

            <p className="profile-email">

              {user.email}

            </p>

            <hr />

            <div className="profile-details">

              <p>

                <i className="fa-solid fa-user me-2"></i>

                <strong>Name :</strong> {user.name}

              </p>

              <p>

                <i className="fa-solid fa-envelope me-2"></i>

                <strong>Email :</strong> {user.email}

              </p>

            </div>

            <button
              className="btn btn-danger mt-4"
              onClick={logout}
            >

              Logout

            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Profile;