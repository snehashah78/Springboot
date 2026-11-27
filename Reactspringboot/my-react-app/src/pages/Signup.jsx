import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      // Register User
      const registerResponse = await fetch(
        "http://localhost:8080/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            role: formData.role,
            password: formData.password
          })
        }
      );

      const registerMessage = await registerResponse.text();

      /*if (!registerResponse.ok) {
        alert(registerMessage);
        return;
      }

      // Send OTP
      const otpResponse = await fetch(
        "http://localhost:8080/auth/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email
          })
        }
      );

      const otpMessage = await otpResponse.text();

      if (otpResponse.ok) {
        alert("Registration Successful! OTP Sent To Your Email.");
        navigate("/otp");
      } else {
        alert(otpMessage);
      } */

       /* if (registerResponse.ok) {
  alert("Registration Successful! Please Login.");
  navigate("/");} */
  if (registerResponse.ok) {

  const qrImage = await registerResponse.text();

  localStorage.setItem("qrImage", qrImage);

  navigate("/setup-2fa");

} else {
  alert(registerMessage);
}

    } catch (error) {
      console.error("Error:", error);
      alert("Server Error");
    }
  };

  return (
    <div className="container">
      <div className="card">

        <h2>Create Account</h2>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Sign Up
          </button>

        </form>

        <span>
          Already have an account? <Link to="/">Login</Link>
        </span>

      </div>
    </div>
  );
};

export default Signup;


/*import React, { useState } from "react";
import { Link } from "react-router-dom";


const Signup = () => {

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:8080/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            role: formData.role,
            password: formData.password
          })
        }
      );
      console.log("hello");
      
      console.log(response.data)

      if (response.ok) {
         alert("Registration successful! Please login.");
      } else {
        alert("Registration failed. Please try again.");
      }

    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="container">
      <div className="card">

        <h2>Create Account</h2>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
          />

          <input
            type="text"
            name="role"
            placeholder="Role"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
          />

          <button type="submit">
            Sign Up
          </button>

        </form>
        <span>
  Already have an account? <Link to="/">Login</Link>
</span>

      </div>
    </div>
  );
};

export default Signup; */