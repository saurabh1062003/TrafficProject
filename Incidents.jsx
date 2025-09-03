import React, { useState } from 'react';

// Card component with internal CSS
const Card = ({ children, bgColor = "#fff" }) => {
  const style = {
    backgroundColor: bgColor,
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  };
  return <div style={style}>{children}</div>;
};

// Generate random incidents
function randomIncidents(n = 12) {
  const types = ['Accident', 'Roadblock', 'Breakdown', 'Heavy Rain', 'Event Crowd'];
  const locs = ['Highway 21','Downtown','Bridge A','Tunnel X','Sector 9','Market Rd'];
  const severityColors = { Low: '#086848ff', Medium: '#f59e0b', High: '#ef4444' };

  return Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    type: types[Math.floor(Math.random() * types.length)],
    location: locs[Math.floor(Math.random() * locs.length)],
    severity: ['Low','Medium','High'][Math.floor(Math.random() * 3)],
    time: new Date(Date.now() - Math.random() * 1e7).toLocaleString(),
    color: severityColors[['Low','Medium','High'][Math.floor(Math.random() * 3)]]
  }));
}

export default function Incidents() {
  const [incidents] = useState(randomIncidents(15));

  // Styles
  const containerStyle = {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "30px",
    backgroundColor: "#df90e1ff",
    minHeight: "100%",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#1b4d94ff",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thStyle = {
    borderBottom: "2px solid #c98d8dff",
    padding: "12px",
    textAlign: "left",
    backgroundColor: "#0d56e8ff",
    fontWeight: "600",
  };

  const tdStyle = {
    padding: "12px",
    borderBottom: "1px solid #0d46baff",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Incidents</h1>

      <Card bgColor="#7ca8c6ff">
        <h2 style={{ fontSize:"20px", fontWeight:"600", marginBottom:"12px" }}>Recent Reports</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Location</th>
                <th style={thStyle}>Severity</th>
                <th style={thStyle}>Time</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((inc) => (
                <tr key={inc.id}>
                  <td style={tdStyle}>{inc.id}</td>
                  <td style={tdStyle}>{inc.type}</td>
                  <td style={tdStyle}>{inc.location}</td>
                  <td style={{ ...tdStyle, color: inc.color, fontWeight: "600" }}>{inc.severity}</td>
                  <td style={tdStyle}>{inc.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
