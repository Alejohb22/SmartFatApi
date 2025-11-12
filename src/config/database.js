const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'luna1231',
    database: process.env.DB_NAME || 'gimnasioDB',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Verificar la conexión
pool.getConnection()
    .then((connection) => {
        console.log('✅ Conexión a MySQL exitosa');
        connection.release();
    })
    .catch((err) => {
        console.error('❌ Error al conectar a MySQL:', err.message);
    });

module.exports = pool;