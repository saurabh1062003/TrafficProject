import React, { useState, useEffect } from 'react';

// Card component with internal CSS
const Card = ({ children, bgColor = "#941a1aff" }) => {
  const style = {
    backgroundColor: bgColor,
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  };
  return <div style={style}>{children}</div>;
};

// Generate mock route data
function genRoutes(n = 8) {
  const statuses = ['Smooth', 'Moderate', 'Congested', 'Blocked', 'Construction'];
  const names = ['Route A','Route B','Route C','Route D','Route E','Route F','Route G','Route H'];
  return Array.from({length: n}, (_, i) => ({
    id: i + 1,
    name: names[i % names.length],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    time: ['12min','15min','20min','25min','--'][Math.floor(Math.random()*5)],
    alerts: Math.floor(Math.random() * 10),
    lastUpdate: new Date(Date.now() - Math.floor(Math.random()*3600000)).toLocaleTimeString()
  }));
}

export default function Routes() {
  const [routes, setRoutes] = useState(genRoutes());

  // Simulate live updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => setRoutes(genRoutes()), 5000);
    return () => clearInterval(interval);
  }, []);

  const containerStyle = {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "30px",
    backgroundColor: "#1d60e6ff",
    minHeight: "100%",
    color:'black'
  };

  const titleStyle = { fontSize: "28px", fontWeight: "bold", color: "#1f2937" };
  const tableStyle = { width: "100%", borderCollapse: "collapse" };
  const tableHeaderStyle = { backgroundColor: "#fcd34d", fontWeight: "600" };
  const rowStyle = (status) => ({
    borderBottom: "1px solid #fef3c7",
    backgroundColor: status === 'Blocked' ? '#fee2e2' : status === 'Congested' ? '#fde68a' : '#e0f7fa'
  });
  const statusColor = (status) => {
    if(status==='Smooth') return '#296551ff';
    if(status==='Moderate') return '#f59e0b';
    if(status==='Congested') return '#f97316';
    if(status==='Blocked') return '#ef4444';
    if(status==='Construction') return '#facc15';
    return '#6b7280';
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Routes</h1>

      <Card bgColor="#3a6eb3ff">
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>Available Routes</h2>
        <table style={tableStyle}>
          <thead>
            <tr style={tableHeaderStyle}>
              <th style={{padding:"10px"}}>ID</th>
              <th style={{padding:"10px"}}>Name</th>
              <th style={{padding:"10px"}}>Status</th>
              <th style={{padding:"10px"}}>ETA</th>
              <th style={{padding:"10px"}}>Alerts</th>
              <th style={{padding:"10px"}}>Last Update</th>
            </tr>
          </thead>
          <tbody>
            {routes.map(r => (
              <tr key={r.id} style={rowStyle(r.status)}>
                <td style={{padding:"8px"}}>{r.id}</td>
                <td style={{padding:"8px"}}>{r.name}</td>
                <td style={{padding:"8px", fontWeight:"600", color: statusColor(r.status)}}>{r.status}</td>
                <td style={{padding:"8px"}}>{r.time}</td>
                <td style={{padding:"8px"}}>{r.alerts}</td>
                <td style={{padding:"8px"}}>{r.lastUpdate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card bgColor="#fef3c7">
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>Summary</h2>
        <p>Total Routes: {routes.length}</p>
        <p>Smooth: {routes.filter(r=>r.status==='Smooth').length}</p>
        <p>Moderate: {routes.filter(r=>r.status==='Moderate').length}</p>
        <p>Congested: {routes.filter(r=>r.status==='Congested').length}</p>
        <p>Blocked: {routes.filter(r=>r.status==='Blocked').length}</p>
        <p>Construction: {routes.filter(r=>r.status==='Construction').length}</p>
        <p>Total Alerts: {routes.reduce((acc,r)=>acc+r.alerts,0)}</p>
      </Card>

      <Card bgColor="#3abe68ff">
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "12px" }}>Route Details Table</h2>
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderStyle}>
                <th style={{padding:"10px"}}>Route Name</th>
                <th style={{padding:"10px"}}>Status</th>
                <th style={{padding:"10px"}}>ETA</th>
                <th style={{padding:"10px"}}>Alerts</th>
                <th style={{padding:"10px"}}>Last Update</th>
              </tr>
            </thead>
            <tbody>
              {routes.map(r=>(
                <tr key={r.id} style={rowStyle(r.status)}>
                  <td style={{padding:"8px"}}>{r.name}</td>
                  <td style={{padding:"8px", fontWeight:"600", color: statusColor(r.status)}}>{r.status}</td>
                  <td style={{padding:"8px"}}>{r.time}</td>
                  <td style={{padding:"8px"}}>{r.alerts}</td>
                  <td style={{padding:"8px"}}>{r.lastUpdate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
