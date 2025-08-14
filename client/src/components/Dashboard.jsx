import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate("/");
  };

  const handlePasswordReset = () => {
    alert("Password reset link has been sent to your email!");
  };

  const firstLetter = user?.name?.charAt(0).toUpperCase() || "U";

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center px-4 py-4 border-b">
        <h2 className="text-xl font-bold text-pink-600">Your Dashboard</h2>
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-pink-600 text-2xl font-bold"
        >
          ×
        </button>
      </div>

      {!user ? (
        <div className="p-6 flex flex-col items-center justify-center h-full text-center">
          <p className="text-gray-600 text-lg font-medium mb-4">
            No user is currently logged in.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Kindly login to access your dashboard.
          </p>
          <button
            onClick={() => {
              onClose();
              navigate("/login");
            }}
            className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 transition"
          >
            Go to Login
          </button>
        </div>
      ) : (
        <div className="p-6 flex flex-col items-center">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-pink-200 shadow-md flex items-center justify-center text-4xl font-bold text-white mb-4 border-4 border-pink-400">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              firstLetter
            )}
          </div>

          {/* Info */}
          <div className="w-full text-center space-y-2">
            {user.name && (
              <div className="bg-pink-50 p-3 rounded-lg shadow-sm">
                <h3 className="text-sm font-semibold text-gray-600">Name</h3>
                <p className="text-lg font-bold text-pink-700">{user.name}</p>
              </div>
            )}

            {user.email && (
              <div className="bg-pink-50 p-3 rounded-lg shadow-sm">
                <h3 className="text-sm font-semibold text-gray-600">Email</h3>
                <p className="text-md font-medium text-gray-800">
                  {user.email}
                </p>
              </div>
            )}

            {/* ✅ User ID - always shown if exists */}
            {user.userID && (
              <div className="bg-pink-50 p-3 rounded-lg shadow-sm">
                <h3 className="text-sm font-semibold text-gray-600">User ID</h3>
                <p className="text-xs font-mono text-gray-700 break-all">
                  {user.userID}
                </p>
              </div>
            )}

            {user.contact && (
              <div className="bg-pink-50 p-3 rounded-lg shadow-sm">
                <h3 className="text-sm font-semibold text-gray-600">Contact</h3>
                <p className="text-md font-medium text-gray-800">
                  {user.contact}
                </p>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="mt-6 w-full flex flex-col space-y-3">
            <button
              onClick={handlePasswordReset}
              className="bg-yellow-400 text-white font-semibold py-2 rounded hover:bg-yellow-500 transition"
            >
              Reset Password
            </button>

            <button
              onClick={handleLogout}
              className="bg-pink-600 text-white font-semibold py-2 rounded hover:bg-pink-700 transition"
            >
              Log Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
