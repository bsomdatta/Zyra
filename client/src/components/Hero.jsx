import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const { user } = useAuth(); // use 'user' exactly as in context
  const navigate = useNavigate();

  const handleClick = async () => {
    if (user) {
      try {
        const message = "I am in danger. Please help!"; // default emergency message
        const response = await fetch("http://localhost:5000/api/alerts/send", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: user.$id, message }),
        });

        const data = await response.json();
        if (data.success) {
          alert("🚨 Alert Sent!");
        } else {
          alert("Failed to send alert");
          console.error(data);
        }
      } catch (err) {
        console.error("Error sending alert:", err);
        alert("Error sending alert");
      }
    } else {
      navigate("/login");
    }
  };

  return (
    <section className="text-center py-20 bg-pink-100">
      <h2 className="text-4xl font-bold mb-4">
        Zyra – Your Personal Safety Companion
      </h2>
      <p className="text-lg mb-6">
        Feel secure with features designed to protect and empower women.
      </p>

      <button
        onClick={handleClick}
        className={`px-6 py-2 rounded ${
          user ? "bg-red-600 hover:bg-red-700" : "bg-gray-500 hover:bg-gray-600"
        } text-white`}
      >
        {user ? "Alert Now" : "Please Login/SignUp to Send Alert"}
      </button>

      {/* Volunteer login/signup button */}
      {!user && (
        <div className="mt-4">
          <button
            onClick={() => navigate("/volunteer/login")}
            className="px-6 py-2 rounded bg-violet-600 hover:bg-violet-700 text-white"
          >
            Volunteer Login / Signup
          </button>
        </div>
      )}
    </section>
  );
};

export default Hero;
