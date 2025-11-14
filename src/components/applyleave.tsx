import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ApplyLeave: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Leave Application:", formData);
    alert("Leave application submitted successfully!");
    navigate("/dashboard"); 
  };

  return (
    <div
      style={{
        minHeight: "100vh",
         height: '100vh',
        width: '100vw',
        backgroundColor: "#3d82c7ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "1rem",
       
      }}
    >
      <div
        style={{
          backgroundColor: "grey",
          borderRadius: "8px",
          padding: "2rem",
          width: "400px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#1e3a8a", marginBottom: "1.5rem" }}>
          Apply for Leave
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Leave Type</label>
            <select
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            >
              <option value="">-- Select Leave Type --</option>
              <option value="Annual">Annual Leave</option>
              <option value="Sick">Sick Leave</option>
              <option value="Maternity">Maternity Leave</option>
              <option value="Paternity">Paternity Leave</option>
              <option value="Emergency">Emergency Leave</option>
            </select>
          </div>

          <div>
            
            <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Start Date</label>
            <input
            placeholder="startdate"
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: "4px",
                border: "1px solid green",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>End Date</label>
            <input
            placeholder="enddate"
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "0.3rem", fontWeight: "bold" }}>Reason</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Reason for leave request"
              required
              rows={4}
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            ></textarea>
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: "#1e3a8a",
              color: "white",
              padding: "0.6rem",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Submit Application
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              background: "none",
              border: "none",
              color: "#1e3a8a",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
             Back to Dashboard
          </button>
        </p>
      </div>
    </div>
  );
};

export default ApplyLeave;
