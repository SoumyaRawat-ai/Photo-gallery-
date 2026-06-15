const express = require('express');
const path = require('path');

const app = express();
const PORT = 3080;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint for photos
app.get('/api/photos', (req, res) => {
  const photos = [
    { id: 1, title: 'Mountain View', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop', description: 'Beautiful mountain landscape' },
    { id: 2, title: 'Ocean Sunset', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop', description: 'Golden sunset over the ocean' },
    { id: 3, title: 'Forest Path', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop', description: 'Serene forest pathway' },
    { id: 4, title: 'City Lights', url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=400&fit=crop', description: 'Night cityscape' },
    { id: 5, title: 'Desert Dunes', url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=400&fit=crop', description: 'Golden sand dunes' },
    { id: 6, title: 'Starry Night', url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop', description: 'Starry night sky' }
  ];
  res.json(photos);
});

// Start server
app.listen(PORT, () => {
  console.log(`✨ Photo gallery server running on http://localhost:${PORT}`);
});
