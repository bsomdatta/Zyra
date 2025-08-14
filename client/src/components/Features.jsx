import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import MapRoute from "./MapRoute";

const Features = () => {
  const { user } = useAuth();
  const [showMap, setShowMap] = useState(false);

  if (user) {
    return (
      <section className="bg-white py-12 px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-pink-600">
          🔐 Zyra Safety Snapshot
        </h2>
        <div className="max-w-3xl mx-auto space-y-6 text-center text-gray-700">
          <div
            onClick={() => setShowMap(true)}
            className="bg-pink-100 p-4 rounded shadow cursor-pointer hover:bg-pink-200 transition"
            title="Click to view route on map"
          >
            🏢 <strong>Nearest Police Station Route</strong>
          </div>
          <div className="bg-pink-100 p-4 rounded shadow">
            👭 <strong>Zyra Users Nearby:</strong> 4 active users within 2 km
          </div>
          <div className="bg-pink-100 p-4 rounded shadow">
            📍 <strong>Last Shared Location:</strong> Park Street, Kolkata
          </div>
          <div className="bg-pink-100 p-4 rounded shadow">
            💡 <strong>Tip:</strong> Keep emergency contacts updated regularly
          </div>
        </div>

        {showMap && (
          <div className="max-w-3xl mx-auto mt-6">
            <MapRoute />
            <button
              onClick={() => setShowMap(false)}
              className="mt-4 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
            >
              Close Map
            </button>
          </div>
        )}
      </section>
    );
  }

  // 🔓 Default version (logged out)
  return (
    <section className="bg-white py-16 px-6">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-12">
        Zyra Safety Circle
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="bg-pink-100 p-6 rounded shadow">
          <h3 className="text-xl font-semibold mb-2">🚨 Emergency Alerts</h3>
          <p>
            Send instant alerts to your emergency contacts with location
            details.
          </p>
        </div>
        <div className="bg-pink-100 p-6 rounded shadow">
          <h3 className="text-xl font-semibold mb-2">
            📍 Live Location Sharing
          </h3>
          <p>
            Let trusted contacts follow your journey in real-time for safety.
          </p>
        </div>
        <div className="bg-pink-100 p-6 rounded shadow">
          <h3 className="text-xl font-semibold mb-2">👭 Community Support</h3>
          <p>Stay updated with nearby Zyra users and public safety alerts.</p>
        </div>
        <div className="bg-pink-100 p-6 rounded shadow">
          <h3 className="text-xl font-semibold mb-2">
            📢 Voice-Activated Alerts
          </h3>
          <p>
            Trigger alerts using a custom voice keyword if your hands aren’t
            free.
          </p>
        </div>
        <div className="bg-pink-100 p-6 rounded shadow">
          <h3 className="text-xl font-semibold mb-2">🔒 Secure Storage</h3>
          <p>Keep emergency documents and ID info securely for quick access.</p>
        </div>
        <div className="bg-pink-100 p-6 rounded shadow">
          <h3 className="text-xl font-semibold mb-2">📞 One-Tap Calling</h3>
          <p>Call the police or your top emergency contact with one tap.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
