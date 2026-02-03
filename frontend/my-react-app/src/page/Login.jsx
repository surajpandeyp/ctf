import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";


const Login = () => {
    const[username , setUsername] = useState();
    const[password , setPassword] = useState();
    const navigation = useNavigate(); 

  const handleSubmit =  async(e) => {
    e.preventDefault();
    
    const res = await fetch("http://localhost:5000/api/login",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            username,
            password
        })

    })
    if(res.status === 401){
        alert("invalid credentials");
        return;
    }
    const data = await res.json();

    const Users = data.user;

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", data.user.username)

    navigation("/home");
  };

  return (
    <div className="register-container">
      <form className="register-box" onSubmit={handleSubmit} method="POST">
        <h2>CTF Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          
        />

        <input
          type="password"
          name="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          
        />

        <button type="submit">Login</button>
        <div className="login-links">
        <Link to="/sign" >SignUp</Link>
        </div>
        
      </form>
    </div>
  );
};

export default Login;
