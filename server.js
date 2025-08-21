const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());

// Helper to generate random sensor data
function getSensorData() {
  return {
    soilMoisture: Math.floor(Math.random() * 101),
    rainDetected: Math.random() < 0.5
  };
}

app.get('/api/sensors', (req, res) => {
  res.json(getSensorData());
});

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
