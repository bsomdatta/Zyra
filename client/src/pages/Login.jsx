import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { account, databases } from "../appwrite/client";

const Login = () => {
  const [emailOrContact, setEmailOrContact] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(emailOrContact, password);

      // Get logged-in user details
      const user = await account.get(); // Get the Appwrite account object
      const userId = user.$id; // This matches the document ID in your DB

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;

            try {
              // Update location in Appwrite DB
              await databases.updateDocument(
                "689ac6e1001a8075e922", // database ID
                "689ac771002e6ceeff7b", // collection ID
                userId, // document ID (must match user's doc)
                {
                  latitude: Number(latitude),
                  longitude: Number(longitude),
                }
              );
            } catch (err) {
              console.error("Failed to update location in Appwrite:", err);
            }

            navigate("/");
          },
          (error) => {
            console.error("Geolocation error:", error);
            navigate("/");
          }
        );
      } else {
        console.warn("Geolocation not supported by this browser.");
        navigate("/");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-pink-100">
      <div className="bg-white shadow-xl rounded-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-pink-600">
          Login to Zyra
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email / Contact */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address / Contact Number
            </label>
            <input
              type="text"
              value={emailOrContact}
              onChange={(e) => setEmailOrContact(e.target.value)}
              placeholder="Email or Contact Number"
              required
              autoFocus
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-pink-500 focus:border-pink-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-4 rounded"
          >
            Log In
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="mt-4 text-center text-sm">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-pink-600 hover:underline font-semibold"
          >
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
