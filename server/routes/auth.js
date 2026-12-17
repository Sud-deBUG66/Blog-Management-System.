
import express from "express";

import {
    registerUser,
    loginUser,
    logoutUser
} from "../controllers/authController.js";

import {
    isGuest,
    isAuthenticated
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Register page
router.get("/register", isGuest, (req, res) => {
    res.render("register", {
        locals: {
            title: "Register",
            description: "Create your blog account"
        }
    });
});

// Register user
router.post("/register", isGuest, registerUser);

// Login page
router.get("/login", isGuest, (req, res) => {
    res.render("login", {
        locals: {
            title: "Login",
            description: "Login to your blog account"
        },
        registered: req.query.registered === "true"
    });
});

// Login user
router.post("/login", isGuest, loginUser);

// Logout user
router.post("/logout", isAuthenticated, logoutUser);

export default router;
