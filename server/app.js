import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import nodemailer from "nodemailer";
import multer from "multer";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

import UserReviews from "./models/reviews.js";
import UploadDetail from "./models/uploads.js";
import cuisineAssistantRouter from "./cuisineAssistant.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = [
    "http://localhost:3000",
    ...(process.env.CLIENT_ORIGINS || "").split(",").map((origin) => origin.trim()).filter(Boolean),
];

// ======================================================
// MIDDLEWARE
// ======================================================

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Origin is not allowed by CORS."));
        },
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", cuisineAssistantRouter);

// ======================================================
// STATIC FILES
// ======================================================

app.use(express.static("public"));

// ======================================================
// MULTER CONFIGURATION
// ======================================================

const uploadDirectory = path.join(process.cwd(), "public", "details");

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (_req, file, cb) => {
        const extension = path.extname(file.originalname);

        cb(
            null,
            `${file.fieldname}_${Date.now()}${extension}`
        );
    },
});

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
    fileFilter: (_req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed."));
        }
    },
});

// ======================================================
// NODEMAILER CONFIGURATION
// ======================================================

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error(
        "EMAIL_USER or EMAIL_PASS is missing from the backend .env file."
    );
}

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },

    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
});

// ======================================================
// VERIFY EMAIL CONNECTION
// ======================================================

async function verifyEmailConnection() {
    try {
        await transporter.verify();

        console.log("Gmail SMTP connection successful!");
    } catch (error) {
        console.error("Gmail SMTP connection failed!");
        console.error("Error code:", error.code);
        console.error("Error message:", error.message);
    }
}

// ======================================================
// HTML ESCAPING
// ======================================================

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[char];
    });
}

// ======================================================
// SEND THANK YOU EMAIL
// ======================================================

async function sendThankYouEmail(name, userEmail) {
    const safeName = escapeHtml(name);

    const mailOptions = {
        from: {
            name: "Svaadisht",
            address: process.env.EMAIL_USER,
        },

        to: userEmail,

        subject: "Thank You for Your Review - Svaadisht",

        text: `Dear ${name},

Thank you for submitting your review to Svaadisht!

We truly appreciate your feedback. Your feedback helps us improve and serve you better.

Regards,
Svaadisht Team`,

        html: `
            <div style="
                font-family: Arial, sans-serif;
                max-width: 550px;
                margin: 20px auto;
                padding: 30px;
                background-color: #fffaf6;
                border-radius: 12px;
                border: 1px solid #f1dfd5;
            ">

                <h1 style="
                    color: #E25E3E;
                    text-align: center;
                ">
                    Svaadisht
                </h1>

                <h2 style="color: #333;">
                    Thank You for Your Review!
                </h2>

                <p style="font-size: 16px; color: #444;">
                    Dear <strong>${safeName}</strong>,
                </p>

                <p style="
                    font-size: 15px;
                    color: #555;
                    line-height: 1.7;
                ">
                    Thank you for taking the time to submit your review.
                    We truly appreciate your feedback.
                </p>

                <p style="
                    font-size: 15px;
                    color: #555;
                    line-height: 1.7;
                ">
                    Your feedback helps us improve our website and
                    provide a better food experience.
                </p>

                <p style="font-size: 15px; color: #555;">
                    We hope to see you again!
                </p>

                <hr style="border: 1px solid #f1dfd5;">

                <p style="
                    color: #E25E3E;
                    font-weight: bold;
                ">
                    Regards,<br>
                    Svaadisht Team
                </p>

            </div>
        `,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Confirmation email processed.");
    console.log("Message ID:", info.messageId);
    console.log("SMTP response:", info.response);
    console.log("Accepted:", info.accepted);
    console.log("Rejected:", info.rejected);

    const accepted = info.accepted?.some(
        (address) =>
            String(address).toLowerCase() ===
            userEmail.toLowerCase()
    );

    if (!accepted) {
        throw new Error(
            "The SMTP server did not accept the recipient."
        );
    }

    return info;
}

// ======================================================
// HEALTH CHECK
// ======================================================

app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Svaadisht backend is running successfully.",
    });
});

// ======================================================
// UPLOAD IMAGE
// ======================================================

app.post("/uploaddata", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                msg: "No image file provided.",
            });
        }

        const result = await UploadDetail.create({
            image: req.file.filename,
        });

        return res.status(201).json({
            success: true,
            msg: "Image uploaded successfully.",
            data: result,
        });
    } catch (error) {
        console.error("Upload error:", error);

        return res.status(500).json({
            success: false,
            msg: "Image upload failed.",
        });
    }
});

// ======================================================
// GET UPLOADED IMAGES
// ======================================================

app.get("/getimage", async (_req, res) => {
    try {
        const data = await UploadDetail.find();

        return res.status(200).json(data);
    } catch (error) {
        console.error("Fetch images error:", error);

        return res.status(500).json({
            success: false,
            msg: "Failed to fetch images.",
        });
    }
});

// ======================================================
// SUBMIT REVIEW AND SEND CONFIRMATION EMAIL
// ======================================================

app.post("/addsubmit", async (req, res) => {
    try {
        const { name, email, comments } = req.body;

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof comments !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !comments.trim()
        ) {
            return res.status(400).json({
                success: false,
                msg: "Please fill in all fields.",
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanComments = comments.trim();

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                msg: "Please enter a valid email address.",
            });
        }

        // Validate input lengths
        if (
            cleanName.length < 2 ||
            cleanName.length > 50 ||
            cleanComments.length < 3 ||
            cleanComments.length > 1000
        ) {
            return res.status(400).json({
                success: false,
                msg: "Please enter a valid name and review.",
            });
        }

        // Save review in MongoDB
        const review = await UserReviews.create({
            name: cleanName,
            email: cleanEmail,
            comments: cleanComments,
        });

        console.log("Review saved successfully in MongoDB.");
        console.log("Review ID:", review._id);

        // Send confirmation email
        try {
            const emailInfo = await sendThankYouEmail(
                cleanName,
                cleanEmail
            );

            return res.status(201).json({
                success: true,
                emailSent: true,
                msg: "Your review was submitted successfully. The email was accepted by the SMTP server.",
                reviewId: review._id,
                messageId: emailInfo.messageId,
            });
        } catch (emailError) {
            console.error("Confirmation email failed.");
            console.error("Error code:", emailError.code);
            console.error("Error message:", emailError.message);
            console.error("SMTP response:", emailError.response);

            // Review is already saved. Do not save it again.
            return res.status(201).json({
                success: true,
                emailSent: false,
                msg: "Your review was saved, but the confirmation email could not be sent.",
                reviewId: review._id,
            });
        }
    } catch (error) {
        console.error("Review submission error:", error);

        return res.status(500).json({
            success: false,
            msg: "Error submitting review.",
        });
    }
});

// ======================================================
// GET ALL REVIEWS
// ======================================================

app.get("/getrev", async (_req, res) => {
    try {
        const revdata = await UserReviews.find().sort({
            _id: -1,
        });

        return res.status(200).json({
            revdata,
        });
    } catch (error) {
        console.error("Fetch reviews error:", error);

        return res.status(500).json({
            success: false,
            msg: "Failed to fetch reviews.",
        });
    }
});

// ======================================================
// DELETE REVIEW
// ======================================================

app.delete("/deleterev/:id", async (req, res) => {
    try {
        const deleted = await UserReviews.findByIdAndDelete(
            req.params.id
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                msg: "Review not found.",
            });
        }

        return res.status(200).json({
            success: true,
            msg: "Review deleted successfully.",
        });
    } catch (error) {
        console.error("Delete review error:", error);

        return res.status(500).json({
            success: false,
            msg: "Failed to delete review.",
        });
    }
});

// ======================================================
// MULTER ERROR HANDLING
// ======================================================

app.use((error, _req, res, _next) => {
    console.error("Request error:", error.message);

    return res.status(400).json({
        success: false,
        msg: error.message || "Request failed.",
    });
});

// ======================================================
// DATABASE CONNECTION AND SERVER START
// ======================================================

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("MongoDB connected successfully!");

        await verifyEmailConnection();

        app.listen(PORT, () => {
            console.log(
                `Svaadisht server running at http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
