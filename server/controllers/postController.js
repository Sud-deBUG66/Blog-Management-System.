
import {
    getPosts,
    createPost,
    getPostById
} from "../models/post.js";
import { pool } from "../config/db.js";

// GET ALL POSTS
export async function getAllPosts(req, res) {
    try {
        const userId = req.user?.id ?? null;
        const posts = await getPosts(userId);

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


// MANAGE POSTS PAGE
export async function showManagePosts(req, res) {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT * FROM posts
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [userId]
        );

        res.render("manage-posts", {
            locals: {
                title: "Manage Posts",
                description: "Manage your blog posts"
            },
            posts: result.rows
        });

    } catch (error) {
        console.error("Manage posts error:", error);
        res.status(500).send("Unable to load manage posts page");
    }
}


// SEARCH POSTS
export async function searchPosts(req, res) {
    try {
        const searchTerm = req.body.searchTerm?.trim();

        if (!searchTerm) {
            return res.redirect("/");
        }

        const userId = req.user?.id ?? null;

        const result = await pool.query(
            `SELECT * FROM posts
             WHERE (user_id IS NULL OR user_id = $2)
             AND (
                title ILIKE $1
                OR content ILIKE $1
                OR category ILIKE $1
             )
             ORDER BY created_at DESC`,
            [`%${searchTerm}%`, userId]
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

        const userId = req.user?.id;
        const author = req.user?.name;

        console.log("========== CREATE POST DEBUG ==========");
        console.log("LOGGED IN USER:", req.user);
        console.log("USER ID:", userId);
        console.log("FORM DATA:", req.body);

        if (!userId) {
            return res.status(401).send("User not logged in");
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

        const newPost = await createPost(
            title.trim(),
            content.trim(),
            author.trim(),
            image,
            category.trim(),
            userId
        );

        console.log("NEW POST SAVED:", newPost);
        console.log("=======================================");

        res.redirect("/");

    } catch (error) {
        console.error("CREATE POST ERROR:", error);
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

        const userId = req.user?.id ?? null;

        const result = await pool.query(
            `SELECT * FROM posts
             WHERE id = $1
             AND (user_id IS NULL OR user_id = $2)`,
            [id, userId]
        );

        const post = result.rows[0];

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
export async function showProfile(req, res) {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT * FROM posts
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [userId]
        );

        res.render("profile", {
            posts: result.rows
        });

    } catch (error) {
        console.error("Profile error:", error);
        res.status(500).send("Unable to load profile");
    }
}


// SHOW EDIT PAGE
export async function showEditPage(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        if (!/^\d+$/.test(id)) {
            return res.status(400).send("Invalid post ID");
        }

        const result = await pool.query(
            `SELECT * FROM posts
             WHERE id = $1 AND user_id = $2`,
            [id, userId]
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

        const userId = req.user.id;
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
                     WHERE id=$6 AND user_id=$7`;

            values = [
                title.trim(),
                content.trim(),
                author.trim(),
                category.trim(),
                image,
                id,
                userId
            ];

        } else {
            query = `UPDATE posts
                     SET title=$1, content=$2, author=$3,
                         category=$4, updated_at=NOW()
                     WHERE id=$5 AND user_id=$6`;

            values = [
                title.trim(),
                content.trim(),
                author.trim(),
                category.trim(),
                id,
                userId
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
        const userId = req.user.id;

        if (!/^\d+$/.test(id)) {
            return res.status(400).send("Invalid post ID");
        }

        const result = await pool.query(
            `DELETE FROM posts
             WHERE id = $1 AND user_id = $2`,
            [id, userId]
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
