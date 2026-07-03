import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Register() {

    const [name,setName]=useState("");

    const [username,setUsername]=useState("");

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const register=async(e)=>{

        e.preventDefault();

        try{

            await api.post("/auth/register",{

                name,
                username,
                email,
                password

            });

            alert("Registration Successful");

        }

        catch(err){

            alert(err.response?.data?.message);

        }

    };

    return(

        <div style={{padding:"40px"}}>

            <h1>EnterpriseConnect</h1>

            <h2>Register</h2>

            <form onSubmit={register}>

                <input
                    placeholder="Name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                />

                <br/><br/>

                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                />

                <br/><br/>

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

                    Register

                </button>

            </form>

            <br/>

            <Link to="/">

                Login

            </Link>

        </div>

    );

}

export default Register;