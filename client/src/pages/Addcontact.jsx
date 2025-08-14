import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../axiosConfig";
import { account } from "../appwrite/client"; // ✅ Import Appwrite account

const AddContact = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    relation: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    try {
      // ✅ Get JWT token from Appwrite
      const jwt = await account.createJWT();

      // ✅ Send contact data without userId
      await api.post(
        "/api/contacts",
        {
          name: formData.name,
          relation: formData.relation,
          phone: formData.phone,
        },
        {
          headers: {
            Authorization: `Bearer ${jwt.jwt}`,
          },
        }
      );

      alert("✅ Contact saved successfully!");
      navigate("/contacts");
    } catch (error) {
      console.error("❌ Failed to save contact:", error);
      alert("Something went wrong while saving the contact.");
    }
  };

  if (!user) {
    return (
      <div className="p-6 text-center text-xl font-semibold text-red-600">
        🚫 No current user access. Kindly login to add an Emergency Contact.
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold text-pink-600 mb-4 text-center">
        ➕ Add Emergency Contact
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">
            Relation
          </label>
          <input
            type="text"
            name="relation"
            required
            value={formData.relation}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            required
            pattern="^\+91[0-9]{10}$"
            maxLength={13}
            value={formData.phone}
            onChange={(e) => {
              let value = e.target.value;

              // If user types only digits, prepend +91
              if (!value.startsWith("+91")) {
                value = "+91" + value.replace(/\D/g, ""); // remove non-digit chars
              }

              // Limit to 13 chars
              if (value.length > 13) {
                value = value.slice(0, 13);
              }

              setFormData({ ...formData, phone: value });
            }}
            placeholder="+911234567890"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-pink-500 text-white py-2 rounded hover:bg-pink-600 transition"
        >
          Save Contact
        </button>
        <button
          onClick={() => navigate("/contacts")}
          type="button"
          className="mt-4 w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded transition"
        >
          🔙 Back to Contacts
        </button>
      </form>
    </div>
  );
};

export default AddContact;
