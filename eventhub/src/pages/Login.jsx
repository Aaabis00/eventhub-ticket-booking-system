import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        if (email === "" || password === "") {

            alert("Please fill all fields");

            return;

        }

        try {

            const response = await fetch("/api/users/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    email,
                    password

                })

            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("currentUser", JSON.stringify(data));

                alert("Login Successful");

                navigate("/");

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

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card p-4">

                        <h2 className="text-center mb-4">

                            User Login

                        </h2>

                        <form onSubmit={handleLogin}>

                            <input
                                type="email"
                                className="form-control mb-3"
                                placeholder="Enter Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <input
                                type="password"
                                className="form-control mb-3"
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                className="btn btn-primary w-100"
                            >

                                Login

                            </button>

                        </form>

                        <p className="text-center mt-3">

                            Don't have an account?

                            <Link to="/signup">

                                {" "}Sign Up

                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;