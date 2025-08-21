import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [sensorData, setSensorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Fetch sensor data from API
  const fetchSensorData = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/sensors');
      const data = await response.json();
      setSensorData(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching sensor data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchSensorData();
  }, []);

  // Irrigation decision logic
  const getIrrigationDecision = () => {
    if (!sensorData) return null;
    const { soilMoisture, rainDetected } = sensorData;
    if (soilMoisture < 30 && !rainDetected) {
      return {
        message: "Irrigation Needed 🌱💧",
        color: "bg-red-500",
        textColor: "text-white",
        borderColor: "border-red-200"
      };
    } else {
      return {
        message: "No Irrigation Required ✅",
        color: "bg-green-500",
        textColor: "text-white",
        borderColor: "border-green-200"
      };
    }
  };

  const irrigationDecision = getIrrigationDecision();

  if (loading && !sensorData) {
    return (
      <div className="dashboard-bg dashboard-center">
        <div className="dashboard-loading">
          <div className="dashboard-spinner"></div>
          <p>Loading sensor data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-bg">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <h1>Smart Irrigation Dashboard</h1>
          <p className="dashboard-subtitle">Monitor soil conditions and irrigation needs in real-time</p>
          <p className="dashboard-updated">Last updated: {lastUpdated.toLocaleTimeString()}</p>
        </div>

        {/* Sensor Cards */}
        <div className="dashboard-cards">
          {/* Soil Moisture Card */}
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>Soil Moisture</h2>
              <span className="dashboard-icon blue" role="img" aria-label="droplets">💧</span>
            </div>
            <div className="dashboard-card-content">
              <div className="dashboard-value blue">{sensorData?.soilMoisture}%</div>
              <div className="dashboard-progress-bar">
                <div 
                  className="dashboard-progress-fill blue"
                  style={{ width: `${sensorData?.soilMoisture}%` }}
                ></div>
              </div>
              <p className="dashboard-status">
                {sensorData?.soilMoisture > 60 ? 'High' : 
                 sensorData?.soilMoisture > 30 ? 'Medium' : 'Low'}
              </p>
            </div>
          </div>

          {/* Rain Detection Card */}
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <h2>Rain Detected</h2>
              <span className="dashboard-icon gray" role="img" aria-label="cloud">☁️</span>
            </div>
            <div className="dashboard-card-content">
              <div className={`dashboard-value ${sensorData?.rainDetected ? 'blue' : 'gray'}`}>{sensorData?.rainDetected ? 'Yes' : 'No'}</div>
              <div className={`dashboard-badge ${sensorData?.rainDetected ? 'rain' : 'norain'}`}>
                {sensorData?.rainDetected ? '🌧️ Rain detected' : '☀️ No rain'}
              </div>
            </div>
          </div>
        </div>

        {/* Irrigation Decision Card */}
        <div className={`dashboard-irrigation-card ${irrigationDecision?.color} ${irrigationDecision?.borderColor}`}>
          <div className="dashboard-irrigation-content">
            <span className={`dashboard-irrigation-icon ${irrigationDecision?.textColor}`} role="img" aria-label="zap">⚡</span>
            <h2 className={`dashboard-irrigation-title ${irrigationDecision?.textColor}`}>Irrigation Status</h2>
            <p className={`dashboard-irrigation-message ${irrigationDecision?.textColor}`}>{irrigationDecision?.message}</p>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="dashboard-refresh">
          <button
            onClick={fetchSensorData}
            disabled={loading}
            className={`dashboard-refresh-btn${loading ? ' loading' : ''}`}
          >
            <span className={`dashboard-refresh-icon${loading ? ' spinning' : ''}`} role="img" aria-label="refresh">🔄</span>
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>

        {/* Info Panel */}
        <div className="dashboard-info-panel">
          <h3>System Information</h3>
          <div className="dashboard-info-grid">
            <div>
              <strong>Irrigation Logic:</strong>
              <p>Irrigation is needed when soil moisture is below 30% and no rain is detected.</p>
            </div>
            <div>
              <strong>Sensor Status:</strong>
              <p>All sensors are active and providing real-time data.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
