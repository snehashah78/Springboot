import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Verify2FA = () => {

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  const navigate = useNavigate();

  //const email = localStorage.getItem("email");


  const handleVerify = async () => {
    try {

      const response = await axios.post(
        "http://localhost:8080/auth/verify-2fa",
        {
          email,
          code
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      navigate("/user-dashboard");

    } catch (error) {
      alert("Invalid Authenticator Code");
    }
  };

  return (
    <div>
      <h2>Google Authenticator Verification</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Authenticator Code"
        onChange={(e) => setCode(e.target.value)}
      />

      <br /><br />

      <button onClick={handleVerify}>
        Verify
      </button>
    </div>
  );
};

export default Verify2FA;