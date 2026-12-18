import session from "express-session";
import dotenv from "dotenv";
import express from "express";
import expressEjsLayouts from "express-ejs-layouts";
import path from "path";
import { fileURLToPath } from "url";
import routes from "./server/routes/main.js";
import authRoutes from "./server/routes/auth.js";
import { getUserById } from "./server/models/user.js";
import helmet from "helmet";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./server/config/db.js";

dotenv.config();
if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is missing from .env file");
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],

                scriptSrc: [
                    "'self'",
                    "https://kit.fontawesome.com"
                ],

                styleSrc: [
                    "'self'",
                    "'unsafe-inline'",
                    "https://fonts.googleapis.com"
                ],

                fontSrc: [
                    "'self'",
                    "https://fonts.gstatic.com",
                    "https://ka-f.fontawesome.com"
                ],


                imgSrc: [
                    "'self'",
                    "data:",
                    "blob:",
                    "https://images.unsplash.com"
                ],


                connectSrc: [
                    "'self'",
                    "https://ka-f.fontawesome.com"
                ]
            }
        }
    })
);

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

const port = process.env.PORT || 4000;

// Body parsing middleware
app.use(express.urlencoded({
    extended: true,
    limit: "10kb"
}));

app.use(express.json({
    limit: "10kb"
}));
const PgSession = connectPgSimple(session);

const sessionStore = new PgSession({
    pool: pool,
    tableName: "user_sessions",
    createTableIfMissing: true
});


app.use(
    session({
        name: "blogpro.sid",
        store: sessionStore,
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);


app.use(async (req, res, next) => {
    try {
        res.locals.currentUser = null;

        if (req.session?.userId) {
            const user = await getUserById(req.session.userId);

            if (user) {
                req.user = user;
                res.locals.currentUser = user;
            }
        }

        next();
    } catch (error) {
        console.error("User loading error:", error);
        next(error);
    }
});

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// EJS configuration
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(expressEjsLayouts);
app.set("layout", "layouts/main");

// Routes
app.use("/", authRoutes);
app.use("/", routes);

// 404 PAGE
app.use((req, res) => {
    res.status(404).send("Page not found");
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
    console.error("Server error:", err);
    res.status(500).send("Internal Server Error");
});

// Start server
app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});
