
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { randomBytes } from "crypto";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL;

app.set("trust proxy", 1);
app.use(express.json());
app.use(express.static("public"));

const URL = mongoose.model("URL", new mongoose.Schema({
    originalUrl: String,
    shortCode: { type: String, unique: true },
    clicks: { type: Number, default: 0 }
}));

const getShortUrl = (req, code) => {
    const base = (BASE_URL || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");
    return `${base}/${code}`;
};

app.post("/api/shorten", async (req, res) => {
    try {
        const { originalUrl, customCode } = req.body;

        if (!originalUrl || !/^https?:\/\//i.test(originalUrl))
            return res.status(400).json({ error: "Enter a valid URL" });

        if (customCode && !/^[a-zA-Z0-9-]+$/.test(customCode))
            return res.status(400).json({ error: "Invalid custom code" });

        const shortCode = customCode || randomBytes(3).toString("hex");

        if (await URL.findOne({ shortCode }))
            return res.status(409).json({ error: "Code already exists" });

        const link = await URL.create({ originalUrl, shortCode });

        res.json({
            ...link.toObject(),
            shortUrl: getShortUrl(req, shortCode)
        });
    } catch (err) {
        if (err.code === 11000)
            return res.status(409).json({ error: "Code already exists" });

        res.status(500).json({ error: "Something went wrong" });
    }
});

app.get("/api/links", async (req, res) => {
    try {
        const links = await URL.find().sort({ _id: -1 });

        res.json(links.map(link => ({
            ...link.toObject(),
            shortUrl: getShortUrl(req, link.shortCode)
        })));
    } catch {
        res.status(500).json({ error: "Unable to load links" });
    }
});

app.get("/:shortCode", async (req, res) => {
    try {
        const link = await URL.findOneAndUpdate(
            { shortCode: req.params.shortCode },
            { $inc: { clicks: 1 } },
            { returnDocument: "after" }
        );

        if (!link) return res.status(404).send("Short URL not found");

        res.redirect(link.originalUrl);
    } catch {
        res.status(500).send("Something went wrong");
    }
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(err => console.log("MongoDB Error:", err.message));
