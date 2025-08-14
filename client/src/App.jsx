import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import Signup from "./pages/SignUp";
import Login from "./pages/Login";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import AddContact from "./pages/AddContact";

// Volunteer pages
import VolunteerSignup from "./pages/VSignup";
import VolunteerLogin from "./pages/VLogin";
import VolunteerDashboard from "./pages/VDashboard";

import { useAuth } from "./context/AuthContext";
import { useEffect } from "react";

function App() {
  const location = useLocation();
  const { user } = useAuth();

  // Force update when location or user changes (helps with re-render)
  useEffect(() => {
    // This effect triggers re-render on location or user change
  }, [location, user]);

  return (
    <div>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Features />
              <Footer />
            </>
          }
        />
        <Route path="/signUp" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/add-contact" element={<AddContact />} />

        {/* Volunteer routes */}
        <Route path="/volunteer/signup" element={<VolunteerSignup />} />
        <Route path="/volunteer/login" element={<VolunteerLogin />} />
        <Route path="/volunteer/dashboard" element={<VolunteerDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
