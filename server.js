
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { randomBytes } from "crypto";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

const URL = mongoose.model("URL", new mongoose.Schema({
    originalUrl: String,
    shortCode: { type: String, unique: true },
    clicks: { type: Number, default: 0 }
}));

app.post("/api/shorten", async (req, res) => {
    try {
        const { originalUrl, customCode } = req.body;

        if (!originalUrl || !/^https?:\/\//i.test(originalUrl))
            return res.status(400).json({ error: "Enter a valid URL" });

        const shortCode = customCode || randomBytes(3).toString("hex");

        if (await URL.findOne({ shortCode }))
            return res.status(409).json({ error: "Code already exists" });

        const link = await URL.create({ originalUrl, shortCode });

        res.json({
            ...link.toObject(),
            shortUrl: `http://localhost:3000/${shortCode}`
        });
    } catch (err) {
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.get("/api/links", async (req, res) => {
    const links = await URL.find().sort({ _id: -1 });
    res.json(links);
});

app.get("/:shortCode", async (req, res) => {
    const link = await URL.findOneAndUpdate(
        { shortCode: req.params.shortCode },
        { $inc: { clicks: 1 } },
        { new: true }
    );

    if (!link) return res.status(404).send("Short URL not found");

    res.redirect(link.originalUrl);
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
        app.listen(3000, () => console.log("Server running on port 3000"));
    })
    .catch(err => console.log("MongoDB Error:", err.message));
