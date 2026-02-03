import React, { useState } from "react";
import "./Register.css";

const Register = () => {
    const[usernmae , setUsername] = useState();
    const[email , setEmail] = useState();
    const[password , setPassword] = useState();
  

 

  const handleSubmit = (e) => {
    e.preventDefault();
    // yahan baad me backend API call karega
    // axios.post("/api/auth/register", form)
  };

  return (
    <div className="register-container">
      <form className="register-box" onSubmit={handleSubmit} method="POST">
        <h2>CTF Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={usernmae}
          onChange={(e) => setUsername(e.target.value)}
          
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
