require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

app.get('/api/apartment-data', async (req, res) => {
    let connection;
    try {
        console.log('API: Kérés érkezett /api/apartment-data végpontra.'); // ÚJ LOG
        connection = await pool.getConnection();
        console.log('API: Adatbázis-kapcsolat sikeresen létrehozva.'); // ÚJ LOG

        const [rows] = await connection.execute("SELECT * FROM apartment_details LIMIT 1;");
        console.log('API: Adatbázis-lekérdezés sikeres.'); // ÚJ LOG

        if (rows.length > 0) {
            const data = rows[0];
            res.json(data);
        } else {
            res.status(404).json({ message: 'Nem található adat.' });
        }

    } catch (err) { 
        console.error('Adatbázis hiba az API kérés közben:', err); // Kicsit pontosított hibaüzenet
        res.status(500).json({ message: 'Szerver oldali hiba történt.' });
    } finally { 
        if (connection) {
            console.log('API: Adatbázis-kapcsolat lezárása.'); // ÚJ LOG
            connection.release();
        }
    }
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`✅ Szerver sikeresen elindult és fut a http://localhost:${PORT} címen`);
});