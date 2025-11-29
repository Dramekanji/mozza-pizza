"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Location {
  id: "hull" | "gatineau";
  name: string;
  address: string;
  phone: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const locations: Location[] = [
  {
    id: "hull",
    name: "Mozza Pizza Hull",
    address: "214 Bd de la Cité-des-Jeunes, Gatineau, QC J8Y 6P6",
    phone: "(819) 777-6699",
    coordinates: {
      lat: 45.4281,
      lng: -75.7390,
    },
  },
  {
    id: "gatineau",
    name: "Mozza Pizza Gatineau",
    address: "425 Bd la Vérendrye E, Gatineau, QC J8R 2W8",
    phone: "(819) 643-6433",
    coordinates: {
      lat: 45.4706,
      lng: -75.6981,
    },
  },
];

interface LocationContextType {
  currentLocation: Location;
  setCurrentLocation: (location: Location) => void;
  showLocationModal: boolean;
  setShowLocationModal: (show: boolean) => void;
  detectingLocation: boolean;
  wasAutoDetected: boolean;
  autoDetectedLocationId: string | null;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [currentLocation, setCurrentLocationState] = useState<Location>(locations[0]);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [wasAutoDetected, setWasAutoDetected] = useState(false);
  const [autoDetectedLocationId, setAutoDetectedLocationId] = useState<string | null>(null);

  useEffect(() => {
    // Check if user has already selected a location
    const savedLocationId = localStorage.getItem("mozzaPizzaLocation");
    const savedWasAutoDetected = localStorage.getItem("mozzaPizzaWasAutoDetected");
    const savedAutoDetectedLocationId = localStorage.getItem("mozzaPizzaAutoDetectedLocationId");

    console.log("Initial load - savedLocationId:", savedLocationId);
    console.log("Initial load - savedWasAutoDetected:", savedWasAutoDetected);
    console.log("Initial load - savedAutoDetectedLocationId:", savedAutoDetectedLocationId);

    if (savedLocationId) {
      const savedLocation = locations.find((loc) => loc.id === savedLocationId);
      if (savedLocation) {
        setCurrentLocationState(savedLocation);
        setWasAutoDetected(savedWasAutoDetected === "true");
        setAutoDetectedLocationId(savedAutoDetectedLocationId);
        console.log("Loaded saved location:", savedLocation.id);
        console.log("Loaded wasAutoDetected:", savedWasAutoDetected === "true");
        console.log("Loaded autoDetectedLocationId:", savedAutoDetectedLocationId);
      }
    } else {
      // First visit - show modal and attempt geolocation
      console.log("First visit - showing modal and detecting location");
      setShowLocationModal(true);
      detectClosestLocation();
    }
  }, []);

  const detectClosestLocation = () => {
    setDetectingLocation(true);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("User location:", latitude, longitude);
          const closest = findClosestLocation(latitude, longitude);
          console.log("Closest location:", closest.name);
          setCurrentLocationState(closest);
          setWasAutoDetected(true);
          setAutoDetectedLocationId(closest.id);
          localStorage.setItem("mozzaPizzaWasAutoDetected", "true");
          localStorage.setItem("mozzaPizzaAutoDetectedLocationId", closest.id);
          setDetectingLocation(false);
        },
        (error) => {
          console.log("Geolocation error:", error);
          // Default to Hull location if geolocation fails
          setCurrentLocationState(locations[0]);
          setWasAutoDetected(false);
          setAutoDetectedLocationId(null);
          localStorage.setItem("mozzaPizzaWasAutoDetected", "false");
          localStorage.removeItem("mozzaPizzaAutoDetectedLocationId");
          setDetectingLocation(false);
        }
      );
    } else {
      console.log("Geolocation not available");
      setDetectingLocation(false);
    }
  };

  const findClosestLocation = (lat: number, lng: number): Location => {
    let closestLocation = locations[0];
    let minDistance = Infinity;

    locations.forEach((location) => {
      const distance = calculateDistance(
        lat,
        lng,
        location.coordinates.lat,
        location.coordinates.lng
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestLocation = location;
      }
    });

    return closestLocation;
  };

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const toRad = (degrees: number): number => {
    return degrees * (Math.PI / 180);
  };

  const setCurrentLocation = (location: Location) => {
    setCurrentLocationState(location);
    localStorage.setItem("mozzaPizzaLocation", location.id);
    // When user manually selects, keep the wasAutoDetected flag as is
    // (it stays true if they're confirming the auto-detected location)
  };

  return (
    <LocationContext.Provider
      value={{
        currentLocation,
        setCurrentLocation,
        showLocationModal,
        setShowLocationModal,
        detectingLocation,
        wasAutoDetected,
        autoDetectedLocationId,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}
