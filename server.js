const express = require('express');
const path = require('path');
const app = express();
const PORT = 5000;

// Serve static files from your frontend folder
app.use(express.static(path.join(__dirname, '../')));

// Example API endpoint
app.get('/api/ideas', (req, res) => {
    res.json([
        { id: 1, title: 'Bamboo Water Bottle', votes: 245, comments: 32 },
        { id: 2, title: 'Solar Charger Case', votes: 189, comments: 28 },
        { id: 3, title: 'Compostable Packaging', votes: 312, comments: 41 }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
