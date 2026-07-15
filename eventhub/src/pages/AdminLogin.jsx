import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    function handleLogin(e) {

        e.preventDefault();

        if (username === "admin" && password === "admin123") {

            localStorage.setItem("admin", "true");

            alert("Admin Login Successful");

            navigate("/admin-dashboard");

        }

        else {

            alert("Invalid Username or Password");

        }

    }

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card p-4">

                        <h2 className="text-center mb-4">

                            Admin Login

                        </h2>

                        <form onSubmit={handleLogin}>

                            <input
                                type="text"
                                className="form-control mb-3"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                className="btn btn-primary w-100"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminLogin;