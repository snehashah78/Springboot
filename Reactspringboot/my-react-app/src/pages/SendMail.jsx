import React, { useState } from "react";
import axios from "axios";

const SendMail = () => {

    const [email, setEmail] = useState("");

    const handleSendMail = async () => {

        try {

            const response = await axios.post(
                `http://localhost:8080/mail/send?email=${email}`
            );

            alert(response.data);

        } catch (error) {

            console.error(error);
            alert("Failed to send mail");

        }
    };

    return (
        <div>
            <h2>Send Email</h2>

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleSendMail}>
                Send Mail
            </button>
        </div>
    );
};

export default SendMail;