import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../axiosConfig";
import { account } from "../appwrite/client"; // ✅ Import Appwrite account

function Contacts() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleAddContact = () => {
    navigate("/add-contact");
  };

  const handleDeleteContact = async (contactId) => {
    try {
      const jwt = await account.createJWT(); // ✅ Get JWT token
      await api.delete(`/api/contacts/${contactId}`, {
        headers: {
          Authorization: `Bearer ${jwt.jwt}`,
        },
      });

      setEmergencyContacts((prev) =>
        prev.filter((contact) => contact._id !== contactId)
      );
    } catch (error) {
      console.error("❌ Failed to delete contact:", error);
    }
  };

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const jwt = await account.createJWT(); // ✅ Get JWT token

        const res = await api.get("/api/contacts", {
          headers: {
            Authorization: `Bearer ${jwt.jwt}`,
          },
        });

        setEmergencyContacts(res.data);
      } catch (error) {
        console.error("❌ Failed to fetch contacts:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchContacts();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded shadow-lg text-center">
          <h2 className="text-xl font-semibold text-red-600 mb-2">
            🚫 No User Logged In
          </h2>
          <p className="text-gray-600">Please login to view your contacts.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-500">Loading contacts...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-xl mx-auto mt-10 bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-pink-600 mb-6">
        Emergency Contacts
      </h2>

      {/* Fixed Woman Helpline Contact */}
      <div className="bg-pink-100 border border-pink-300 p-4 rounded-md mb-6 shadow-sm">
        <div className="text-lg font-bold text-pink-700">📞 Woman Helpline</div>
        <div className="text-sm text-pink-600">
          National Women's Safety Helpline
        </div>
        <div className="text-sm font-semibold text-pink-800">1091</div>
      </div>

      {emergencyContacts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg font-medium">No contacts added yet.</p>
          <p className="text-sm text-gray-400">
            Add your emergency contacts to get help faster when needed.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {emergencyContacts.map((contact) => (
            <li
              key={contact._id}
              className="border border-gray-200 p-4 rounded-md shadow-sm bg-gray-50 hover:shadow-md transition flex justify-between items-center"
            >
              <div>
                <div className="text-lg font-semibold text-gray-800">
                  {contact.name}
                </div>
                <div className="text-sm text-gray-500">{contact.relation}</div>
                <div className="text-sm font-medium text-pink-700">
                  📞{" "}
                  <a href={`tel:${contact.phone}`} className="underline">
                    {contact.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleDeleteContact(contact._id)}
                className="ml-4 px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={handleAddContact}
        className="mt-8 w-full bg-pink-500 hover:bg-pink-600 text-white font-medium py-2.5 rounded-md transition duration-200"
      >
        ➕ Add Emergency Contact
      </button>
    </div>
  );
}

export default Contacts;
