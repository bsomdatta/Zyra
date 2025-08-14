import React, { useEffect, useState } from "react";
import { useVolunteer } from "../context/VolunteerContext";

const VolunteerDashboard = () => {
  const { volunteer, fetchVolunteer, logout } = useVolunteer();
  const [assignments, setAssignments] = useState([]);

  // Fetch assigned tasks periodically
  useEffect(() => {
    fetchVolunteer();
    const interval = setInterval(() => {
      fetchAssignments();
    }, 5000); // refresh every 5s

    return () => clearInterval(interval);
  }, []);

  const fetchAssignments = async () => {
    try {
      const token = localStorage.getItem("volunteerToken");
      const res = await fetch("/server/volunteer/assignments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setAssignments(data.assignments || []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-500 text-white p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Volunteer Dashboard</h1>
          <button
            onClick={logout}
            className="bg-indigo-900 px-4 py-2 rounded hover:bg-indigo-800"
          >
            Logout
          </button>
        </div>

        {/* Volunteer Info */}
        {volunteer && (
          <div className="bg-indigo-800 p-6 rounded shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-2">{volunteer.name}</h2>
            <p>
              <span className="font-bold">Volunteer ID:</span>{" "}
              {volunteer.userId}
            </p>
            <p>
              <span className="font-bold">Email:</span> {volunteer.email}
            </p>
            <p>
              <span className="font-bold">Phone:</span> {volunteer.phone}
            </p>
          </div>
        )}

        {/* Duty Assignments */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Your Assignments</h2>
          {assignments.length === 0 ? (
            <p>No current assignments</p>
          ) : (
            <div className="space-y-4">
              {assignments.map((task) => (
                <div
                  key={task.id}
                  className="bg-purple-800 p-4 rounded shadow hover:bg-purple-700 transition"
                >
                  <p>
                    <span className="font-bold">Task:</span> {task.title}
                  </p>
                  <p>
                    <span className="font-bold">Location:</span>{" "}
                    {task.location.address || "Unknown"}
                  </p>
                  <p>
                    <span className="font-bold">Distance:</span> {task.distance}{" "}
                    km
                  </p>
                  <p>
                    <span className="font-bold">Assigned At:</span>{" "}
                    {new Date(task.assignedAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
