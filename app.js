const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const notFoundMiddleware = require("./middlewares/notFound.middleware");
const errorMiddleware = require("./middlewares/error.middleware");
const demoRoute = require("./routes/demo/demo.route");
const fileRoute = require("./routes/demo/file.route");
const v2Route = require("./routes/v2/auth.route");

const app = express();

// Allow the React app (a different origin) to call this API and send cookies
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.static("./public")); // TO SERVE ANY STATIC FILES like html, css, js, images

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use("/api/v1/demo", demoRoute);
app.use("/api/v1/files", fileRoute);
app.use("/api/v2", v2Route);

// 404 Not Found Route Handler
app.use(notFoundMiddleware);

// Global Error Handler
app.use(errorMiddleware);

module.exports = app