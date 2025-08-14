import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { VolunteerProvider } from "./context/VolunteerContext.jsx";
import "leaflet/dist/leaflet.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <VolunteerProvider>
          <App />
        </VolunteerProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
