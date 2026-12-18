
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432,

    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

pool.on("error", (err) => {
    console.error("Unexpected PostgreSQL error:", err);
});

pool.query(`
    SELECT
        current_database() AS database,
        current_user AS db_user,
        inet_server_addr() AS server
`)
.then(result => {
    console.log("CONNECTED DATABASE:", result.rows[0]);
})
.catch(error => {
    console.error("DATABASE CHECK ERROR:", error);
});

export { pool };
