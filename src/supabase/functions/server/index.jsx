import { useState, useEffect } from "react";

const API_BASE = "https://your-server-url/make-server-de1c3c83";

// Auth
export async function signup({ email, password, role, user_metadata }) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role, user_metadata }),
  });
  return res.json();
}

// Profile
export function useProfile(token) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!token) return;
    async function fetchProfile() {
      const res = await fetch(`${API_BASE}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProfile(data.profile);
    }
    fetchProfile();
  }, [token]);

  return profile;
}

export async function updateProfile(token, updates) {
  const res = await fetch(`${API_BASE}/profile`, {
    method: "PUT",
    headers: { 
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updates)
  });
  return res.json();
}

// Pickups
export async function createPickup(token, pickupData) {
  const res = await fetch(`${API_BASE}/pickups`, {
    method: "POST",
    headers: { 
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(pickupData)
  });
  return res.json();
}

export async function getPickups(token) {
  const res = await fetch(`${API_BASE}/pickups`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function updatePickupStatus(token, pickupId, statusData) {
  const res = await fetch(`${API_BASE}/pickups/${pickupId}/status`, {
    method: "PUT",
    headers: { 
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(statusData)
  });
  return res.json();
}

// Prices
export async function getPrices() {
  const res = await fetch(`${API_BASE}/prices`);
  return res.json();
}

export async function updatePrices(token, prices) {
  const res = await fetch(`${API_BASE}/prices`, {
    method: "PUT",
    headers: { 
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(prices)
  });
  return res.json();
}

// Example Component
export default function Dashboard({ token }) {
  const profile = useProfile(token);
  const [pickups, setPickups] = useState([]);

  useEffect(() => {
    async function loadPickups() {
      if (!token) return;
      const data = await getPickups(token);
      setPickups(data.pickups || []);
    }
    loadPickups();
  }, [token]);

  if (!profile) return <div>Loading...</div>;

  return (
    <div>
      <h1>Welcome, {profile.email}</h1>
      <h2>Your Pickups:</h2>
      <ul>
        {pickups.map(p => (
          <li key={p.id}>{p.id} - {p.status}</li>
        ))}
      </ul>
    </div>
  );
}
