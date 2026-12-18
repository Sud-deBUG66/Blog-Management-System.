import { pool } from "../config/db.js";

// Register a new user
export async function createUser(name, email, password) {
    const result = await pool.query(
        `INSERT INTO users (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, created_at`,
        [name, email, password]
    );

    return result.rows[0];
}

// Find user by email
export async function getUserByEmail(email) {
    const result = await pool.query(
        `SELECT id, name, email, password, created_at
         FROM users
         WHERE email = $1`,
        [email]
    );

    return result.rows[0];
}


// Find user by ID
export async function getUserById(id) {
    const result = await pool.query(
        `SELECT id, name, email, created_at
         FROM users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
}
