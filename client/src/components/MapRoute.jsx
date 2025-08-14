import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import L from "leaflet";

// Define icon to fix missing default marker icon in React Leaflet
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Utility function for distance calculation
const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const deg2rad = (deg) => deg * (Math.PI / 180);
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
};

const MapRoute = () => {
  const [currentPosition, setCurrentPosition] = useState(null);
  const [route, setRoute] = useState([]);
  const [nearestStationCoords, setNearestStationCoords] = useState(null);
  const [nearestStationName, setNearestStationName] = useState("");
  const [distance, setDistance] = useState(null);

  // Step 2: Function to fetch nearest police station from Overpass API
  async function fetchNearestPoliceStation(lat, lon) {
    const query = `
    [out:json][timeout:25];
    node["amenity"="police"](around:5000,${lat},${lon});
    out;
  `;

    const endpoints = [
      "https://overpass-api.de/api/interpreter",
      "https://overpass.kumi.systems/api/interpreter",
    ];

    for (let endpoint of endpoints) {
      try {
        const url = `${endpoint}?data=${encodeURIComponent(query)}`;
        const response = await fetch(url);
        if (!response.ok) continue;

        const data = await response.json();
        if (data.elements?.length > 0) {
          const nearest = data.elements[0];
          return {
            lat: nearest.lat,
            lon: nearest.lon,
            tags: nearest.tags || {},
          };
        }
      } catch (error) {
        console.error(`Error from ${endpoint}:`, error);
      }
    }
    return null;
  }

  // Step 3: Fetch route using OpenRouteService API
  const fetchRoute = async (start, end) => {
    const apiKey =
      "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjliZjQzMTkxNGU0ZjRmZTk5MGY5N2Q3ZGY0MDRiZDg4IiwiaCI6Im11cm11cjY0In0=";
    const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${apiKey}&start=${start[1]},${start[0]}&end=${end[1]},${end[0]}`;

    console.log("Fetching route:", url);

    try {
      const res = await fetch(url);
      console.log("ORS Status:", res.status);
      if (!res.ok) throw new Error(`ORS error: ${res.status}`);
      const data = await res.json();
      console.log("ORS Response:", data);

      if (data.features?.[0]?.geometry?.coordinates) {
        const coords = data.features[0].geometry.coordinates.map(
          ([lng, lat]) => [lat, lng]
        );
        console.log("Route coordinates:", coords);
        setRoute(coords);
      } else {
        console.warn("No geometry found in ORS response");
      }
    } catch (error) {
      console.error("Error fetching route:", error);
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition([latitude, longitude]);

        const nearestStation = await fetchNearestPoliceStation(
          latitude,
          longitude
        );
        if (nearestStation) {
          setNearestStationCoords([nearestStation.lat, nearestStation.lon]);
          setNearestStationName(
            nearestStation.tags.name || "Nearest Police Station"
          );

          const dist = getDistanceFromLatLonInKm(
            latitude,
            longitude,
            nearestStation.lat,
            nearestStation.lon
          );
          setDistance(dist.toFixed(2));

          await fetchRoute(
            [latitude, longitude],
            [nearestStation.lat, nearestStation.lon]
          );
        } else {
          alert("Could not find a nearby police station.");
        }
      },
      () => {
        alert("Unable to retrieve your location");
      }
    );
  }, []);

  if (!currentPosition) {
    return <p>Loading map...</p>;
  }

  return (
    <div>
      <MapContainer
        center={currentPosition}
        zoom={13}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={currentPosition} icon={icon}>
          <Popup>Your Location</Popup>
        </Marker>

        {nearestStationCoords && (
          <Marker position={nearestStationCoords} icon={icon}>
            <Popup>{nearestStationName}</Popup>
          </Marker>
        )}

        {route.length > 0 && <Polyline positions={route} color="red" />}
      </MapContainer>

      {distance && (
        <p className="mt-2 text-center text-gray-700">
          Distance to nearest police station: <strong>{distance} km</strong>
        </p>
      )}
    </div>
  );
};

export default MapRoute;
