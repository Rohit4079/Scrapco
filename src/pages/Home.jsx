import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Use a small delay to let navigate + localStorage sync
    const timeout = setTimeout(() => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (!token || !storedUser) {
        navigate("/login");
      } else {
        setUser(JSON.parse(storedUser));
      }
    }, 100); // short delay

    return () => clearTimeout(timeout);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🏡 Welcome to ScrapCo!</h1>
      {user && <h3>Hello, {user.name}! 👋</h3>}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
