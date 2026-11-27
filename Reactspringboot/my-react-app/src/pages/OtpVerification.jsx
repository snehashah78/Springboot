import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OtpVerification() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const verifyOtp = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/auth/verify-otp",
        {
          email,
          otp,
        }
      );

      setMessage(res.data);

 // Email ko save kar lo taaki next page me use ho sake
      localStorage.setItem("email", email);

      // QR Verification page
      navigate("/verify-2fa");


    } catch (error) {
      setMessage("OTP Verification Failed");
    }
  };

  return (
    <div>
      <h2>Verify OTP</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <br /><br />

      <button onClick={verifyOtp}>
        Verify OTP
      </button>

      <p>{message}</p>
    </div>
  );
}

export default OtpVerification;