
import { getUserById } from "../models/user.js";


// OPTIONAL AUTHENTICATION
export async function attachUser(req, res, next) {
    try {
        if (req.session?.userId) {
            const user = await getUserById(req.session.userId);

            if (!user) {
                return req.session.destroy((error) => {
                    if (error) {
                        console.error("Session destroy error:", error);
                        return res.status(500).send("Session error");
                    }

                    req.user = null;
                    next();
                });
            }

            req.user = user;
        } else {
            req.user = null;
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
