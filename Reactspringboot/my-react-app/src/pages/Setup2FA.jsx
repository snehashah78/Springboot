import React from "react";

const Setup2FA = () => {

  const qrImage = localStorage.getItem("qrImage");

  return (
    <div className="container">
      <div className="card">

        <h2>Scan QR With Google Authenticator</h2>

        <img
          src={`data:image/png;base64,${qrImage}`}
          alt="QR Code"
          width="250"
        />

        <p>
          Open Google Authenticator App and scan this QR
        </p>

      </div>
    </div>
  );
};

export default Setup2FA;