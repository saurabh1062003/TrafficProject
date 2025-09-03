import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const data = [
  { time: "08:00", traffic: 200 },
  { time: "09:00", traffic: 500 },
  { time: "10:00", traffic: 800 },
  { time: "11:00", traffic: 650 },
  { time: "12:00", traffic: 700 },
  { time: "13:00", traffic: 900 },
];

export default function Dashboard() {
  const containerStyle = {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "30px",
    backgroundColor: "#f0f4f8",
    height: "100%",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1f2937",
    backgroundColor:"#de8686ff",
    height: "190px",
    paddingLeft:'45%',
    borderRadius:'9px'
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  };

  const cardStyle = (bgColor = "#fff") => ({
    backgroundColor: bgColor,
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  });

  const cardTitleStyle = {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "12px",
    color: "#111827",
  };

  const smallCardStyle = (bgColor, textColor = "#fff") => ({
    ...cardStyle(bgColor),
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "120px",
    color: textColor,
  });

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Dashboard</h2>

      {/* Top Cards */}
      <div style={gridStyle}>
        <div style={smallCardStyle("#4f46e5")}>
          <h3>Total Vehicles</h3>
          <p style={{ fontSize: "28px", fontWeight: "700" }}>1,250</p>
        </div>
        <div style={smallCardStyle("#f59e0b")}>
          <h3>Incidents Today</h3>
          <p style={{ fontSize: "28px", fontWeight: "700" }}>12</p>
        </div>
        <div style={smallCardStyle("#10b981")}>
          <h3>Active Cameras</h3>
          <p style={{ fontSize: "28px", fontWeight: "700" }}>18</p>
        </div>
        <div style={smallCardStyle("#ef4444")}>
          <h3>Average Speed</h3>
          <p style={{ fontSize: "28px", fontWeight: "700" }}>45 km/h</p>
        </div>
      </div>

      {/* Charts and Overview */}
      <div style={gridStyle}>
        <div style={cardStyle("#e0e7ff")}>
          <h3 style={cardTitleStyle}>Traffic Flow (Today)</h3>
          <LineChart width={500} height={300} data={data}>
            <CartesianGrid stroke="#825d5dff" strokeDasharray="5 5" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="traffic" stroke="#1e1892ff" strokeWidth={3} />
          </LineChart>
        </div>

        <div style={cardStyle("#766d43ff")}>
          <h3 style={cardTitleStyle}>System Overview</h3>
          <p>
            Futops Traffic System monitors city-wide traffic in real time. It integrates traffic
            flow data, camera feeds, incident reports, and analytics to provide a centralized
            dashboard for traffic management.
          </p>
          <p style={{ marginTop: "8px" }}>
            Key features:
            <ul style={{ paddingLeft: "16px", marginTop: "4px" }}>
              <li>Live traffic monitoring</li>
              <li>Incident alerts and notifications</li>
              <li>Analytics and reporting</li>
              <li>Camera and sensor integration</li>
            </ul>
          </p>
        </div>
      </div>

      {/* Additional Cards */}
      <div style={gridStyle}>
        <div style={cardStyle("#4d7f65ff")}>
          <h3 style={cardTitleStyle}>Traffic Density</h3>
          <p>
            High congestion in downtown areas during peak hours. Recommended routes are displayed in
            green.
          </p>
        </div>
        <div style={cardStyle("#a18b8bff")}>
          <h3 style={cardTitleStyle}>Upcoming Maintenance</h3>
          <p>
            Road maintenance scheduled on 5 major streets next week. Traffic will be rerouted
            accordingly.
          </p>
        </div>
      </div>
    </div>
  );
}
