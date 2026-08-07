import express from "express";
const router = express.Router();
import { getPosts, createPost, getPostById } from "../models/post.js";
import upload from "../config/multer.js";
import { pool } from "../config/db.js";


// get all posts
router.get("/", async (req, res) => {
    const posts = await getPosts();
    const locals = {
        title: "Blog Management System",
        description: "Blog Management System project created with NodeJS, ExpressJS, & PostgreSQL"
    }
    res.render("index", { locals, posts });
});



// get all posts search
router.post("/search", async (req, res) => {
    try {
        const searchTerm = req.body.searchTerm;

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

    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});


// OPEN create blog
router.get("/create", (req, res) => {
    res.render("create");
});

router.post("/create", upload.single("image"), async (req, res) => {
    const { title, content, author, category } = req.body;
    const image = "/uploads/blog-images/" + req.file.filename;
    await createPost(title, content, author, image, category);
    res.redirect("/");
});


//get post by id
router.get("/post/:id", async (req, res) => {
    const id = req.params.id;
    const post = await getPostById(id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("post", { post });
});

router.get("/profile", (req, res) => {
    res.render("profile");
});


// Edit page
router.get("/edit/:id", async (req, res) => {
    try {
        const { id } = req.params;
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
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// UPDATE POST
router.post("/edit/:id", upload.single("image"), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, author, category } = req.body;

        let image;

        if (req.file) {
            image = "/uploads/blog-images/" + req.file.filename;

            await pool.query(
                `UPDATE posts
                 SET title=$1,
                     content=$2,
                     author=$3,
                     category=$4,
                     image=$5,
                     updated_at=NOW()
                 WHERE id=$6`,
                [title, content, author, category, image, id]
            );
        } else {
            await pool.query(
                `UPDATE posts
                 SET title=$1,
                     content=$2,
                     author=$3,
                     category=$4,
                     updated_at=NOW()
                 WHERE id=$5`,
                [title, content, author, category, id]
            );
        }

        res.redirect(`/post/${id}`);

    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating post");
    }
});

// delete post
router.post("/delete/:id", async (req, res) => {
    try {
        await pool.query(
            "DELETE FROM posts WHERE id = $1",
            [req.params.id]
        );

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting post");
    }
});


export default router;



