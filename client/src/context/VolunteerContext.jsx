import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const VolunteerContext = createContext();
export const useVolunteer = () => useContext(VolunteerContext);

export const VolunteerProvider = ({ children }) => {
  const navigate = useNavigate();
  const [volunteer, setVolunteer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Vite environment variable
  const API_BASE = import.meta.env.VITE_SERVER_URL;

  // ------------------ SIGNUP ------------------
  const signup = async ({
    name,
    email,
    phone,
    aadhar,
    password,
    lat = null,
    lng = null,
  }) => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`${API_BASE}/volunteer/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          aadhar,
          password,
          lat,
          lng,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Signup failed");

      setVolunteer(data.volunteer);
      localStorage.setItem("volunteerToken", data.sessionToken);

      navigate("/volunteer/dashboard");
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ LOGIN ------------------
  const login = async ({ identifier, password }) => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`${API_BASE}/volunteer/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      setVolunteer(data.volunteer);
      localStorage.setItem("volunteerToken", data.sessionToken);

      navigate("/volunteer/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ LOGOUT ------------------
  const logout = async () => {
    try {
      setLoading(true);
      await fetch(`${API_BASE}/volunteer/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("volunteerToken")}`,
        },
      });

      localStorage.removeItem("volunteerToken");
      setVolunteer(null);
      navigate("/volunteer/login");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ FETCH CURRENT VOLUNTEER ------------------
  const fetchVolunteer = async () => {
    const token = localStorage.getItem("volunteerToken");
    if (!token) return;

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/volunteer/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch volunteer");

      setVolunteer(data.volunteer);
    } catch (err) {
      console.error(err);
      setVolunteer(null);
      localStorage.removeItem("volunteerToken");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteer();
  }, []);

  return (
    <VolunteerContext.Provider
      value={{
        volunteer,
        loading,
        error,
        signup,
        login,
        logout,
        fetchVolunteer,
      }}
    >
      {children}
    </VolunteerContext.Provider>
  );
};
