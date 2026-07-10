const express = require("express");
const cors = require("cors");   // add this
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://create-post-cpoejxm6d-codex-adil.vercel.app",
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
}));

app.use(express.json());


const upload = multer({
    storage: multer.memoryStorage()
});

app.post("/posts", upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Image is required"
            });
        }

        const result = await uploadFile(req.file.buffer);

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        return res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
});

app.get("/posts", async (req, res) => {
    try {
        const posts = await postModel.find();

        return res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
});

module.exports = app;