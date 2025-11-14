import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaMoon,
  FaSun,
  FaBell,
} from "react-icons/fa";
import { motion } from "framer-motion";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Load dark mode
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved === "true") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const handleLogout = () => navigate("/login");

  const teamMembers = [
    {
      name: "Keith Shanty",
      role: "System Admin",
      avatar: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    },
    {
      name: "Debug Kenn",
      role: "HR Manager",
      avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140047.png",
    },
    {
      name: "Topshotter Wyc",
      role: "Supervisor",
      avatar: "https://cdn-icons-png.flaticon.com/512/236/236831.png",
    },
  ];

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        overflowY: "auto",
        background: darkMode
          ? "linear-gradient(135deg, #0f172a, #1e293b)"
          : "linear-gradient(135deg, #dce9ff, #b3c7ff)",
        color: darkMode ? "white" : "black",
        display: "flex",
        flexDirection: "column",
        transition: "0.4s ease-in-out",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          backgroundColor: darkMode ? "#111827" : "#05070eff",
          color: "white",
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transition: "0.3s",
        }}
      >
        <h2 style={{ margin: 0 }}>Employee Dashboard</h2>

        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          {/* Notification Bell */}
          <motion.div
            whileHover={{ scale: 1.3, opacity: 0.8 }}
            style={{
              cursor: "pointer",
              color: "white",
              fontSize: "1.3rem",
              transition: "0.3s",
            }}
          >
            <FaBell />
          </motion.div>

          {/* Dark Mode Toggle */}
          <motion.button
            onClick={() => setDarkMode(!darkMode)}
            whileTap={{ scale: 0.8 }}
            animate={{ rotate: darkMode ? 360 : 0 }}
            transition={{ duration: 0.5 }}
            style={{
              background: "transparent",
              color: "white",
              border: "1px solid #ccc",
              padding: "0.4rem 0.8rem",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1.1rem",
              display: "flex",
              alignItems: "center",
              transition: "0.3s",
            }}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </motion.button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "brown",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "0.5rem 1rem",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          flexGrow: 1,
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "1rem" }}
        >
          Welcome to your Leave Management Portal
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ marginBottom: "2rem" }}
        >
          Select the type of leave you wish to apply for:
        </motion.p>

        {/* Leave Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          {[
            { label: "Annual Leave", color: "#1a1e29ff", to: "annual" },
            { label: "Sick Leave", color: "#1e3a8a", to: "sick" },
            { label: "Study Leave", color: "#01040cff", to: "study" },
            { label: "Maternity Leave", color: "#99a6caff", to: "maternity" },
          ].map((btn, index) => (
            <motion.div
              key={btn.to}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
            >
              <Link
                to={`/apply-leave?type=${btn.to}`}
                style={{
                  backgroundColor: btn.color,
                  color: "white",
                  padding: "1rem 2rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: "bold",
                  transition: "0.3s",
                }}
              >
                {btn.label}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <h2 style={{ marginBottom: "1.5rem" }}>Team Members</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
            maxWidth: "900px",
            margin: "0 auto 3rem",
          }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              style={{
                backgroundColor: darkMode ? "#1e293b" : "white",
                padding: "1rem",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "0.3s",
              }}
            >
              <img
                src={member.avatar}
                alt={member.name}
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  marginBottom: "0.8rem",
                }}
              />
              <h4>{member.name}</h4>
              <p style={{ color: darkMode ? "#9ca3af" : "#374151" }}>
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Social Icons */}
      <div
        style={{
          position: "fixed",
          top: "50%",
          right: "20px",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          backgroundColor: darkMode ? "#111827" : "white",
          padding: "1rem",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          transition: "0.3s",
        }}
      >
        {[
          { icon: <FaFacebookF />, color: "#1877f2" },
          { icon: <FaTwitter />, color: "#1da1f2" },
          { icon: <FaInstagram />, color: "#d62976" },
          { icon: <FaLinkedinIn />, color: "#0077b5" },
        ].map((item, index) => (
          <div
            key={index}
            style={{
              fontSize: "1.7rem",
              color: item.color,
              cursor: "pointer",
              transition: "transform 0.3s, opacity 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform =
                "scale(1.3)";
              (e.currentTarget as HTMLDivElement).style.opacity = "0.8";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLDivElement).style.opacity = "1";
            }}
          >
            {item.icon}
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "1rem",
          backgroundColor: darkMode ? "#1f2937" : "#7a91d1",
          color: "white",
          fontSize: "0.9rem",
        }}
      >
        © {new Date().getFullYear()} Employee Leave Management System
      </footer>
    </div>
  );
};

export default Dashboard;