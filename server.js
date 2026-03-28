const express = require("express");
const cors = require("cors");
const mysql = require("mysql"); // Import the mysql library

const app = express();

// --- DATABASE CONNECTION SETUP ---
// Action: Fill in your MySQL connection details here.
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',     // Your MySQL username (e.g., 'root')
    password: 'Krishna@123', // The password for your user
    database: 'bus_tracker_db'     // The name of the database you created
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database successfully!');
});

app.use(cors());
app.use(express.json());

// --- MODIFIED ENDPOINTS FOR MYSQL ---

// This endpoint now saves data to the MySQL database.
app.post('/location', (req, res) => {
    const { id, lat, lon } = req.body;

    if (!id) {
        return res.status(400).json({ error: 'Bus ID is required' });
    }

    const timestamp = Date.now();
    // This "UPSERT" command for MySQL will INSERT a new bus, or UPDATE the location on duplicate key.
    const query = `
        INSERT INTO bus_locations (bus_id, lat, lon, timestamp)
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE lat = ?, lon = ?, timestamp = ?;
    `;
    const values = [id, lat, lon, timestamp, lat, lon, timestamp];

    db.query(query, values, (err, result) => {
        if (err) {
            console.error("Database error on POST:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json({ message: "Location updated successfully in MySQL DB!" });
    });
});

// This endpoint now retrieves all locations from the MySQL database.
app.get('/location', (req, res) => {
    res.set('Cache-Control', 'no-cache');

    db.query('SELECT * FROM bus_locations', (err, results) => {
        if (err) {
            console.error("Database error on GET:", err);
            return res.status(500).json({ error: "Database error" });
        }
        // Convert the database's array result into the object format your old frontend expects.
        const locationsObject = results.reduce((acc, row) => {
            acc[row.bus_id] = { lat: row.lat, lon: row.lon, timestamp: row.timestamp };
            return acc;
        }, {});
        res.json(locationsObject);
    });
});

// --- STATIC FILES AND SERVER START (No change needed here) ---
app.use(express.static('public'));
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`);
});