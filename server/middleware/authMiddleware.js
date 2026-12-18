
import { getUserById } from "../models/user.js";

// OPTIONAL AUTHENTICATION
export async function attachUser(req, res, next) {
    try {
        if (req.session?.userId) {
            req.user = await getUserById(req.session.userId);
        }

        next();

    } catch (error) {
        console.error("Attach user error:", error);
        res.status(500).send("Unable to identify user");
    }
}

// Check whether user is logged in
export async function isAuthenticated(req, res, next) {
    try {
        if (!req.session || !req.session.userId) {
            return res.redirect("/login");
        }

        const user = await getUserById(req.session.userId);

        if (!user) {
            req.session.destroy(() => {
                res.redirect("/login");
            });
            return;
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("Authentication middleware error:", error);
        res.status(500).send("Authentication error");
    }
}

// Allow only logged-out users
export function isGuest(req, res, next) {
    if (req.session?.userId) {
        return res.redirect("/");
    }

    next();
}
