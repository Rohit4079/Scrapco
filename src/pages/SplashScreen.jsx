import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={styles.container}>
      <div style={styles.logoBox}>
        <img
          src="/scrapco.png" // 👈 Replace with your logo file path (e.g. /assets/logo.png)
          alt="ScrapCo Logo"
          style={styles.logo}
        />
        <h3 style={styles.logoTextMain}>SCRAP</h3>
        <h4 style={styles.logoTextSub}>CO</h4>
      </div>

      <h1 style={styles.title}>ScrapCo</h1>
      <p style={styles.subtitle}>Smart Scrap Management</p>
      <p style={styles.tagline}>Turning waste into wealth, sustainably</p>

      <div style={styles.loader}></div>
    </div>
  );
};

const styles = {
  container: {
    background: "linear-gradient(135deg, #00C97B 0%, #00B2FF 100%)",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    textAlign: "center",
  },
  logoBox: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: "20px",
    padding: "30px",
    marginBottom: "20px",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.1)",
    width: "120px",
    height: "120px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: "40px",
    height: "40px",
    marginBottom: "10px",
  },
  logoTextMain: {
    color: "#00A35C",
    margin: 0,
    fontWeight: "bold",
  },
  logoTextSub: {
    color: "#004E92",
    margin: 0,
    fontSize: "0.9rem",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.1rem",
    opacity: 0.9,
    marginBottom: "5px",
  },
  tagline: {
    fontSize: "0.9rem",
    opacity: 0.8,
    marginBottom: "30px",
  },
  loader: {
    width: "40px",
    height: "4px",
    backgroundColor: "rgba(255,255,255,0.6)",
    borderRadius: "2px",
    animation: "blink 1.2s infinite ease-in-out",
  },
};

// 👇 Add keyframe animation manually
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes blink {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 1; }
}`, styleSheet.cssRules.length);

export default SplashScreen;
