
import express from "express";
import upload, { verifyUploadedImage } from "../config/multer.js";
import {
    isAuthenticated,
    attachUser
} from "../middleware/authMiddleware.js";
import {
    getAllPosts,
    showManagePosts,
    searchPosts,
    showCreatePage,
    createNewPost,
    showPost,
    showProfile,
    showEditPage,
    updatePost,
    deletePost
} from "../controllers/postController.js";

const router = express.Router();

// HOME PAGE
router.get("/", attachUser, getAllPosts);

// SINGLE POST PAGE
router.get("/posts/:id", attachUser, showPost);

// MANAGE POSTS PAGE
router.get("/posts", isAuthenticated, showManagePosts);

// SEARCH POSTS
router.post("/search", attachUser, searchPosts);

// CREATE POST PAGE
router.get("/create", isAuthenticated, showCreatePage);

// CREATE NEW POST
router.post(
    "/create",
    isAuthenticated,
    upload.single("image"),
    verifyUploadedImage,
    createNewPost
);

// PROFILE PAGE
router.get("/profile", isAuthenticated, showProfile);

// EDIT POST PAGE
router.get("/edit/:id", isAuthenticated, showEditPage);

// UPDATE POST
router.post(
    "/edit/:id",
    isAuthenticated,
    upload.single("image"),
    verifyUploadedImage,
    updatePost
);

// DELETE POST
router.post(
    "/delete/:id",
    isAuthenticated,
    deletePost
);


export default router;
