import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const login = async (e) => {

        e.preventDefault();

        try {

            const res = await api.post("/auth/login", {

                email,
                password

            });

            localStorage.setItem("token", res.data.token);
            alert("Login Successful");
            window.location.href = "/dashboard";

        }

        catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div style={{padding:"40px"}}>

            <h1>EnterpriseConnect</h1>

            <h2>Login</h2>

            <form onSubmit={login}>

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <br/><br/>

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <br/><br/>

                <button>

                    Login

                </button>

            </form>

            <br/>

            <Link to="/register">

                Create Account

            </Link>

        </div>

    );

}

export default Login;