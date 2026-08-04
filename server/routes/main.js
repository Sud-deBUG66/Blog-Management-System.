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


// OPEN EDITOR PAGE
router.get("/editor", (req, res) => {
    res.render("editor");
});

router.post("/editor", upload.single("image"), async (req, res) => {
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


export default router;



