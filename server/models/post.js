
import { pool } from "../config/db.js";

// GET POSTS
export async function getPosts(userId = null) {

    const result = await pool.query(
        `SELECT * FROM posts
         WHERE user_id IS NULL OR user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    );

    return result.rows;
}

// GET SINGLE POST
export async function getPostById(id) {

    const result = await pool.query(
        "SELECT * FROM posts WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

// CREATE POST
export async function createPost(title, content, author, image, category, userId) {

    const result = await pool.query(
        `INSERT INTO posts
        (title, content, author, image, category, user_id)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [title, content, author, image, category, userId]
    );

    return result.rows[0];
}
