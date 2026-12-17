import {
    getPosts,
    createPost,
    getPostById
} from "../models/post.js";
import { pool } from "../config/db.js";

// GET ALL POSTS
export async function getAllPosts(req, res) {
    try {
        const posts = await getPosts();

        const locals = {
            title: "Blog Management System",
            description: "Blog Management System built with Node.js, Express.js and PostgreSQL"
        };

        res.render("index", { locals, posts });

    } catch (error) {
        console.error("Get posts error:", error);
        res.status(500).send("Unable to load blog posts");
    }
}


// SEARCH POSTS
export async function searchPosts(req, res) {
    try {
        const searchTerm = req.body.searchTerm?.trim();

        if (!searchTerm) {
            return res.redirect("/");
        }

        const result = await pool.query(
            `SELECT * FROM posts
             WHERE title ILIKE $1
             OR content ILIKE $1
             OR category ILIKE $1
             ORDER BY created_at DESC`,
            [`%${searchTerm}%`]
        );

        res.render("search", {
            data: result.rows,
            searchTerm
        });

    } catch (error) {
        console.error("Search error:", error);
        res.status(500).send("Search failed");
    }
}


// SHOW CREATE PAGE
export function showCreatePage(req, res) {
    res.render("create");
}


// CREATE NEW POST
export async function createNewPost(req, res) {
    try {
        const { title, content, category } = req.body;
        const author = req.user.name;

        if (
            !title?.trim() ||
            !content?.trim() ||
            !author?.trim() ||
            !category?.trim()
        ) {
            return res.status(400).send("All required fields must be filled");
        }

        const image = req.file
            ? "/uploads/blog-images/" + req.file.filename
            : null;

        await createPost(
            title.trim(),
            content.trim(),
            author.trim(),
            image,
            category.trim()
        );

        res.redirect("/");

    } catch (error) {
        console.error("Create post error:", error);
        res.status(500).send("Unable to create post");
    }
}


// GET SINGLE POST
export async function showPost(req, res) {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).send("Invalid post ID");
        }

        const post = await getPostById(id);

        if (!post) {
            return res.status(404).send("Post not found");
        }

        res.render("post", { post });

    } catch (error) {
        console.error("Get post error:", error);
        res.status(500).send("Unable to load post");
    }
}


// SHOW PROFILE PAGE
export function showProfile(req, res) {
    res.render("profile");
}


// SHOW EDIT PAGE
export async function showEditPage(req, res) {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).send("Invalid post ID");
        }

        const result = await pool.query(
            "SELECT * FROM posts WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("Post not found");
        }

        res.render("modify", {
            heading: "Edit Post",
            submit: "Update Post",
            post: result.rows[0]
        });

    } catch (error) {
        console.error("Edit page error:", error);
        res.status(500).send("Unable to load edit page");
    }
}


// UPDATE POST
export async function updatePost(req, res) {
    try {
        const { id } = req.params;
        const { title, content, category } = req.body;
        const author = req.user.name;

        if (!/^\d+$/.test(id)) {
            return res.status(400).send("Invalid post ID");
        }

        if (
            !title?.trim() ||
            !content?.trim() ||
            !author?.trim() ||
            !category?.trim()
        ) {
            return res.status(400).send("All required fields must be filled");
        }

        const image = req.file
            ? "/uploads/blog-images/" + req.file.filename
            : null;

        let query;
        let values;

        if (image) {
            query = `UPDATE posts
                     SET title=$1, content=$2, author=$3,
                         category=$4, image=$5, updated_at=NOW()
                     WHERE id=$6`;

            values = [
                title.trim(),
                content.trim(),
                author.trim(),
                category.trim(),
                image,
                id
            ];
        } else {
            query = `UPDATE posts
                     SET title=$1, content=$2, author=$3,
                         category=$4, updated_at=NOW()
                     WHERE id=$5`;

            values = [
                title.trim(),
                content.trim(),
                author.trim(),
                category.trim(),
                id
            ];
        }

        const result = await pool.query(query, values);

        if (result.rowCount === 0) {
            return res.status(404).send("Post not found");
        }

        res.redirect(`/post/${id}`);

    } catch (error) {
        console.error("Update post error:", error);
        res.status(500).send("Unable to update post");
    }
}


// DELETE POST
export async function deletePost(req, res) {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).send("Invalid post ID");
        }

        const result = await pool.query(
            "DELETE FROM posts WHERE id = $1",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).send("Post not found");
        }

        res.redirect("/");

    } catch (error) {
        console.error("Delete post error:", error);
        res.status(500).send("Unable to delete post");
    }
}
