import { pool } from "../config/db.js";

export async function getPosts() {
    const result = await pool.query(
        "SELECT * FROM posts ORDER BY created_at DESC"
    );
    return result.rows;
}

export async function getPostById(id) {
    const result = await pool.query(
        "SELECT * FROM posts WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

export async function createPost(title, content, author, image, category) {
    const result = await pool.query(
        `INSERT INTO posts
        (title, content, author, image, category)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [title, content, author, image, category]
    );
    return result.rows[0];
}

