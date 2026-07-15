import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    async function handleSignup(e) {

        e.preventDefault();

        if (name === "" || email === "" || password === "" || confirmPassword === "") {

            alert("Please fill all fields");

            return;

        }

        if (password !== confirmPassword) {

            alert("Passwords do not match");

            return;

        }

        try {

            const response = await fetch("/api/users/signup", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name,

                    email,

                    password

                })

            });

            const data = await response.json();

            if (response.ok) {

                alert("Signup Successful");

                navigate("/login");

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

            <h2>User Signup</h2>

            <form onSubmit={handleSignup}>

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button className="btn btn-primary">

                    Sign Up

                </button>

            </form>

        </div>

    );

}

export default Signup;