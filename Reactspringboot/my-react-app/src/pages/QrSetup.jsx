
import React, { useState } from "react";
import axios from "axios";

function QrSetup() {

  const [email, setEmail] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const generateQR = async () => {

    const res = await axios.get(
      `http://localhost:8080/auth/generate-qr/${email}`
    );

    setQrUrl(res.data);
  };

  return (
    <div>

      <input
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={generateQR}>
        Generate QR
      </button>

      <p>{qrUrl}</p>

    </div>
  );
}

export default QrSetup;