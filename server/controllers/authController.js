import bcrypt from "bcrypt";
import {
    createUser,
    getUserByEmail
} from "../models/user.js";

// REGISTER USER
export async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body;

        // Validate fields

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).send("Invalid input");
        }

        const cleanName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!cleanName || !normalizedEmail || !password) {
            return res.status(400).send("All fields are required");
        }

        if (cleanName.length > 60 || normalizedEmail.length > 254) {
            return res.status(400).send("Input is too long");
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).send("Invalid email address");
        }

        if (password.length < 8) {
            return res.status(400).send("Password must contain at least 8 characters");
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).send("Password is too long");
        }


        // Check whether email already exists
        const existingUser = await getUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).send("Email already registered");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save user
        await createUser(
            cleanName,
            normalizedEmail,
            hashedPassword
        );

        res.redirect("/login?registered=true");

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === "23505") {
            return res.status(409).send("Email already registered");
        }

        res.status(500).send("Registration failed");
    }
}


// LOGIN USER
export async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).send("Invalid input");
        }

        if (!email.trim() || !password) {
            return res.status(400).send("Email and password are required");
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).send("Invalid email or password");
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find user
        const user = await getUserByEmail(normalizedEmail);

        if (!user) {
            return res.status(401).send("Invalid email or password");
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).send("Invalid email or password");
        }

        // Regenerate session to prevent session fixation
        req.session.regenerate((error) => {
            if (error) {
                console.error("Session error:", error);
                return res.status(500).send("Login failed");
            }

            req.session.userId = user.id;

            req.session.save((error) => {
                if (error) {
                    console.error("Session save error:", error);
                    return res.status(500).send("Login failed");
                }

                res.redirect("/");
            });
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).send("Login failed");
    }
}


// LOGOUT USER
export function logoutUser(req, res) {
    req.session.destroy((error) => {
        if (error) {
            console.error("Logout error:", error);
            return res.status(500).send("Logout failed");
        }

        res.clearCookie("connect.sid");
        res.redirect("/login");
    });
}
