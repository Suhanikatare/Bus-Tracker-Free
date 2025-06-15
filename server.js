const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // enable CORS
app.use(express.json()); // parses incoming requests with JSON

// Store multiple buses by their IDs
let busLocations = {};

app.post('/location', (req, res) => {
    const { id, lat, lon } = req.body;

    if (id == undefined) {
        return res.status(400).json({error:'Bus ID is required'})
    }

    busLocations[id] = { lat, lon, timestamp: Date.now() };
    res.json({ message: "Location updated successfully!" });
});

// Retrieve all bus locations
app.get('/location', (req, res) => {
    res.set('Cache-Control', 'no-cache'); // disable cache
    res.json(busLocations);
});

// Serve static files
app.use(express.static('public'));

// Start server
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`);
});