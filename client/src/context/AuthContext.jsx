import React, { createContext, useContext, useState, useEffect } from "react";
import { account, databases } from "../appwrite/client"; // Your Appwrite client setup
import { ID } from "appwrite";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentAccount = await account.get();
        setUser(currentAccount);
      } catch {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  const signup = async (email, password, name, extraData = {}) => {
    try {
      // Create user in Appwrite Auth
      const newUser = await account.create(ID.unique(), email, password, name);

      // Immediately log them in after signup
      await account.createEmailPasswordSession(email, password);

      const currentAccount = await account.get();
      setUser(currentAccount);

      // Create document in DB with extra data like lat/long
      await databases.createDocument(
        "689ac6e1001a8075e922", // Replace with your DB ID
        "689ac771002e6ceeff7b", // Replace with your collection ID
        ID.unique(),
        {
          name,
          email,
          lat: extraData.lat || null,
          long: extraData.long || null,
        }
      );
    } catch (error) {
      console.error("Signup failed:", error.message);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      // Delete any existing session before creating a new one
      try {
        await account.deleteSession("current");
      } catch {
        // ignore if no session active
      }

      await account.createEmailPasswordSession(email, password);
      const currentAccount = await account.get();
      setUser(currentAccount);
    } catch (error) {
      console.error("Login failed:", error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        userId: user?.$id || null,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
