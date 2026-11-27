import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  //const [otp, setOtp] = useState("");
  const [authCode, setAuthCode] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const parseResponse = async (response) => {
    const text = await response.text();
    try {
      return JSON.parse(text);
    } catch {
      return { rawText: text };
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8080/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await parseResponse(response);

      if (response.ok) {
        alert(data.message || "OTP Sent Successfully");
        setShowOtp(true);
      } else {
        alert(data.message || data.rawText || "Login Failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  /*const verifyOtp = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            otp: otp
          })
        }
      );

      const data = await parseResponse(response);

      if (!response.ok) {
        alert(data.message || data.rawText || "Invalid OTP");
        return;
      }*/
     const verify2FA = async () => {

  try {

    const response = await fetch(
      "http://localhost:8080/auth/verify-2fa",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: formData.email,
          code: authCode
        })
      }
    );

    const data = await parseResponse(response);

    if (!response.ok) {
      alert(data.message || data.rawText || "Invalid Code");
      return;
    }

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "username",
      data.username
    );

    localStorage.setItem(
      "role",
      data.role
    );

    alert("Login Successful");

    if (data.role === "ADMIN") {
      navigate("/admin");
    } else {
      navigate("/user");
    }

  } catch (error) {

    console.error(error);
    alert("Server Error");

  }
};

      if (!data.token) {
        alert(data.message || data.rawText || "Login failed: invalid server response");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      localStorage.setItem("role", data.role);

      alert("Login Successful");

      if (data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } 
    catch (error) {
      console.error(error);
      alert("Server Error");
    }
   } ;

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome Back 👋</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {!showOtp && (
            <button type="submit">
              Login
            </button>
          )}
        </form>

        {showOtp && (
          <>
           <input
  type="text"
  placeholder="Enter Google Authenticator Code"
  value={authCode}
  onChange={(e) => setAuthCode(e.target.value)}
/>

            <button
              type="button"
              onClick={verify2FA}
            >
              Verify Authentication
            </button>
          </>
        )}

        <div className="signup-text">
          Don't have an account?{" "}
          <Link to="/signup">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;


/*import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:8080/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        }
      );

      const data = await response.json();
    
      if (response.ok) {

        alert(data.message || "OTP Sent To Your Email");

        setShowOtp(true);

      } else {

        alert(data.message || "Login Failed");

      }

    } catch (error) {

      console.error(error);
      alert("Server Error");

    }
  };

  const verifyOtp = async () => {

    try {

      const response = await fetch(
        "http://localhost:8080/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            otp: otp
          })
        }
      );

      const data = await response.json();

      if (response.ok) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        localStorage.setItem("role", data.role);

        alert("Login Successful");

        if (data.role === "ADMIN") {
          navigate("/admin");
        } else {
          navigate("/user");
        }

      } else {

        alert(data.message || "Invalid OTP");

      }

    } catch (error) {

      console.error(error);
      alert("Server Error");

    }
  };

  const handleGoogleLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  const handleGithubLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/github";
  };

  const handleLinkedinLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/linkedin";
  };

  return (
    <div className="container">

      <div className="card">

        <h2>Welcome Back 👋</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {!showOtp && (
            <button type="submit">
              Login
            </button>
          )}

        </form>

        {showOtp && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              type="button"
              onClick={verifyOtp}
            >
              Verify OTP
            </button>
          </>
        )}

        <div className="divider">
          OR
        </div>

        <button
          className="oauth-btn"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>

        <button
          className="oauth-btn"
          onClick={handleGithubLogin}
        >
          Continue with GitHub
        </button>

        <button
          className="oauth-btn"
          onClick={handleLinkedinLogin}
        >
          Continue with LinkedIn
        </button>

        <div className="signup-text">
          Don't have an account?{" "}
          <Link to="/signup">
            Sign Up
          </Link>
        </div>

      </div>

    </div>
  );
};

export default Login;

/*
/*import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:8080/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (response.ok) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        localStorage.setItem("role", data.role);

        alert(data.message || "Login Successful");

        if (data.role === "ADMIN") {
          navigate("/admin");
        } else {
          navigate("/user");
        }

      } else {
        alert(data.message || "Login Failed");
      }

    } catch (error) {

      console.error(error);
      alert("Server Error");

    }
  };

  const handleGoogleLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  const handleGithubLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/github";
  };

  const handleLinkedinLogin = () => {
    window.location.href =
      "http://localhost:8080/oauth2/authorization/linkedin";
  };

  return (
    <div className="container">

      <div className="card">

        <h2>Welcome Back 👋</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <div className="divider">
          OR
        </div>

        <button
          className="oauth-btn"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>

        <button
          className="oauth-btn"
          onClick={handleGithubLogin}
        >
          Continue with GitHub
        </button>

        <button
          className="oauth-btn"
          onClick={handleLinkedinLogin}
        >
          Continue with LinkedIn
        </button>

        <div className="signup-text">
          Don't have an account?{" "}
          <Link to="/signup">
            Sign Up
          </Link>
        </div>

      </div>

    </div>
  );
};

export default Login;
*/