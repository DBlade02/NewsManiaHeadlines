const mysql = require('mysql2/promise');

// MySQL connection configuration
const dbConfig = {
    host: 'localhost',
    user: 'root',           // Change if you have a different MySQL user
    password: '4242@Avad',           // Add your MySQL password here
    database: 'newsmania',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Initialize database (create table if not exists)
async function initializeDatabase() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Connected to MySQL database');

        // Create users table if it doesn't exist
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                phone VARCHAR(20) NOT NULL,
                profile_image LONGTEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        console.log('✅ Users table ready');
        connection.release();
    } catch (error) {
        console.error('❌ Database initialization error:', error.message);
        process.exit(1);
    }
}

// Initialize on module load
initializeDatabase();

module.exports = pool;
