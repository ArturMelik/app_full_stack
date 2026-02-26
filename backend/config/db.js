const { Pool } = require('pg');

// Usamos directamente la URL de conexión que te da NeonDB
const pool = new Pool({ 
    connectionString: process.env.DATABASE_URL,
    ssl: { 
        rejectUnauthorized: false // NeonDB exige SSL para conectarse desde la nube
    } 
});

module.exports = pool;