import React, { useState, useEffect } from 'react';

// Card component with internal CSS
const Card = ({ children, bgColor = "#fff" }) => {
  const style = {
    backgroundColor: bgColor,
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  };
  return <div style={style}>{children}</div>;
};

// Generate random camera data
function genCameras(n = 12) {
  const locations = ['North', 'East', 'West', 'South', 'Central', 'Sector 9', 'Downtown'];
  return Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    name: `Camera ${i + 1}`,
    location: locations[i % locations.length],
    status: Math.random() > 0.2 ? 'Online' : 'Offline',
    uptime: `${Math.floor(Math.random() * 24)}h ${Math.floor(Math.random() * 60)}m`,
    alerts: Math.floor(Math.random() * 10)
  }));
}

export default function Cameras() {
  const [cams, setCams] = useState(genCameras());

  // Simulate live status update
  useEffect(() => {
    const interval = setInterval(() => {
      setCams(genCameras(12));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerStyle = {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "30px",
    backgroundColor: "#f3f4f6",
    minHeight: "100%"
  };

  const titleStyle = { fontSize: "28px", fontWeight: "bold", color: "#1f2937" };
  const listStyle = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Cameras</h1>

      <Card bgColor="#26648cff">
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>Camera Overview</h2>
        <div style={listStyle}>
          {cams.map(cam => (
            <div key={cam.id} style={{
              padding: "15px",
              borderRadius: "10px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              borderLeft: cam.status === "Online" ? "4px solid #15e5a0ff" : "4px solid #ef4444"
            }}>
              <h3 style={{ fontWeight: "600", fontSize: "18px" }}>{cam.name}</h3>
              <p style={{ margin: "4px 0" }}>Location: <strong>{cam.location}</strong></p>
              <p>Status: <span style={{ color: cam.status === "Online" ? "#57bf9cff" : "#ef4444", fontWeight: "600" }}>{cam.status}</span></p>
              <p>Uptime: {cam.uptime}</p>
              <p>Alerts: {cam.alerts}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card bgColor="#dbb729ff">
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>Camera Summary</h2>
        <p>Total Cameras: {cams.length}</p>
        <p>Online: {cams.filter(c => c.status === "Online").length}</p>
        <p>Offline: {cams.filter(c => c.status === "Offline").length}</p>
        <p>Total Alerts: {cams.reduce((acc, c) => acc + c.alerts, 0)}</p>
      </Card>

      <Card bgColor="#266c3fff">
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>Detailed Table</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#12dc7eff", fontWeight: "600" }}>
              <th style={{ padding: "10px" }}>Name</th>
              <th style={{ padding: "10px" }}>Location</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Uptime</th>
              <th style={{ padding: "10px" }}>Alerts</th>
            </tr>
          </thead>
          <tbody>
            {cams.map(cam => (
              <tr key={cam.id} style={{ borderBottom: "1px solid #3959c0ff" }}>
                <td style={{ padding: "8px" }}>{cam.name}</td>
                <td style={{ padding: "8px" }}>{cam.location}</td>
                <td style={{ padding: "8px", color: cam.status === "Online" ? "#081f17ff" : "#ef4444", fontWeight: "600" }}>{cam.status}</td>
                <td style={{ padding: "8px" }}>{cam.uptime}</td>
                <td style={{ padding: "8px" }}>{cam.alerts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
