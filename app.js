import dotenv from "dotenv";
dotenv.config();
import express from "express";
import bodyParser from "body-parser";
import expressEjsLayouts from "express-ejs-layouts";
import path from "path";
import { fileURLToPath } from "url";
import routes from "./server/routes/main.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
const port = process.env.PORT || 4000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));
app.use(expressEjsLayouts);
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layouts/main");
app.set("view engine", "ejs");
app.use("/", routes);

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});