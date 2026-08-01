import express from "express";
const router = express.Router();


router.get("", async (req, res) => {
    const locals = {
        title: "Blog Management System",
        description: "Blog Management System project created with NodeJS, ExpressJS, & PostgreSQL"
    }
    res.render("index");
});


router.get("/editor", async (req, res) => {
    res.render("editor");
});


router.get("/profile", async (req, res) => {
    res.render("profile");
});


export default router;



