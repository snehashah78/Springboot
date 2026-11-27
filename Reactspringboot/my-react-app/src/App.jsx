import { BrowserRouter, Routes, Route } from "react-router-dom";
import OtpVerification from "./pages/OtpVerification";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import OAuthSuccess from "./pages/OAuthSuccess";
import SendMail from "./pages/SendMail";
import Verify2FA from "./pages/Verify2FA";
import QrSetup from "./pages/QrSetup";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/user"
          element={<UserDashboard />}
        />

        <Route
          path="/oauth-success"
          element={<OAuthSuccess />}
        />
 
  <Route
          path="/sendmail"
          element={<SendMail />}
        />
        
        <Route path="/otp" 
        element={<OtpVerification />} 
        />

        <Route path="/verify-2fa" 
        element={<Verify2FA />} 
        />

        <Route path="/qr-setup" 
        element={<QrSetup />} 
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;