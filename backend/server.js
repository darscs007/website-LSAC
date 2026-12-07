import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import multer from "multer"
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto"
import { mkdirSync } from "node:fs"
import { unlink } from "node:fs/promises"
import { basename, dirname, extname, join } from "node:path"
import { fileURLToPath } from "node:url"

const app = express()
const PORT = 6969
const uploadsFolder = join(dirname(fileURLToPath(import.meta.url)), "uploads")

mkdirSync(uploadsFolder, { recursive: true })

const upload = multer({
    storage: multer.diskStorage({
        destination: uploadsFolder,
        filename: (req, file, done) => {
            done(null, `${randomBytes(16).toString("hex")}${extname(file.originalname).toLowerCase()}`)
        },
    }),
    limits: { fileSize: 500 * 1024 * 1024 },
    fileFilter: (req, file, done) => {
        if (file.mimetype.startsWith("video/")) {
            done(null, true)
        } else {
            done(new Error("Only video files are allowed."))
        }
    },
})

app.use(cors())
app.use(express.json())
app.use("/uploads", express.static(uploadsFolder))

mongoose.connect("mongodb://127.0.0.1:27017/vlogit").then(() => {
    console.log("MongoDB connected")
}).catch((e) => {
    console.log("MongoDB connection failed:", e.message)
})

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    parola: { type: String, required: true },
})

const userModel = mongoose.model('users', userSchema)

const vlogSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    tags: [String],
    videoUrl: String,
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
}, { timestamps: true })

const vlogModel = mongoose.model('vlogs', vlogSchema)

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
    const hash = scryptSync(password, salt, 64).toString('hex')
    return `${salt}:${hash}`
}

function checkPassword(password, savedPassword) {
    const [salt, savedHash] = savedPassword.split(':')
    const enteredHash = Buffer.from(hashPassword(password, salt).split(':')[1], 'hex')
    const savedHashBuffer = Buffer.from(savedHash, 'hex')

    return enteredHash.length === savedHashBuffer.length
        && timingSafeEqual(enteredHash, savedHashBuffer)
}

function showUser(user) {
    return {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
    }
}

app.get("/health", (req, res) => {
    res.status(200).json({
        server: "ok",
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    })
})

app.post("/user-post", async (req, res) => {
    try {
        const { name, phone, email, password } = req.body

        if (!name || !phone || !email || !password) {
            return res.status(400).json({ message: "All fields are required." })
        }

        const existingUser = await userModel.findOne({ email: email.toLowerCase() })
        if (existingUser) {
            return res.status(409).json({ message: "An account with this email already exists." })
        }

        const user = await userModel.create({
            name,
            phone,
            email: email.toLowerCase(),
            parola: hashPassword(password),
        })

        res.status(201).json({ user: showUser(user) })
    } catch (e) {
        console.log("Signup failed:", e.message)
        res.status(500).json({ message: "Could not create the account." })
    }
})

app.post("/user-login", async (req, res) => {
    try {
        const email = String(req.body.email || "").toLowerCase()
        const password = String(req.body.password || "")
        const user = await userModel.findOne({ email })

        if (!user || !checkPassword(password, user.parola)) {
            return res.status(401).json({ message: "Email or password is incorrect." })
        }

        res.status(200).json({ user: showUser(user) })
    } catch (e) {
        console.log("Login failed:", e.message)
        res.status(500).json({ message: "Could not sign in." })
    }
})

app.get("/vlogs", async (req, res) => {
    try {
        const vlogs = await vlogModel.find().sort({ createdAt: -1 })
        res.status(200).json({ vlogs })
    } catch (e) {
        console.log("Could not load vlogs:", e.message)
        res.status(500).json({ message: "Could not load vlogs." })
    }
})

app.get("/user-vlogs/:userId", async (req, res) => {
    try {
        const vlogs = await vlogModel.find({ userId: req.params.userId }).sort({ createdAt: -1 })
        res.status(200).json({ vlogs })
    } catch (e) {
        console.log("Could not load vlogs:", e.message)
        res.status(500).json({ message: "Could not load vlogs." })
    }
})

app.post("/vlog-post", upload.single("video"), async (req, res) => {
    try {
        const { name, description, tags, userId } = req.body

        if (!name || !userId || !req.file) {
            return res.status(400).json({ message: "A title, video and user are required." })
        }

        const user = await userModel.findById(userId)
        if (!user) {
            return res.status(404).json({ message: "User not found." })
        }

        const vlog = await vlogModel.create({
            name: name.trim(),
            description: description || "",
            tags: tags ? tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
            videoUrl: `/uploads/${req.file.filename}`,
            userId: user._id,
        })

        res.status(201).json({ vlog })
    } catch (e) {
        console.log("Vlog post failed:", e.message)
        res.status(500).json({ message: "Could not post the vlog." })
    }
})

app.put("/vlog-edit/:vlogId", async (req, res) => {
    try {
        const { name, description, tags, userId } = req.body

        if (!name || !userId) {
            return res.status(400).json({ message: "A title and user are required." })
        }

        const vlog = await vlogModel.findOneAndUpdate(
            { _id: req.params.vlogId, userId },
            {
                name: name.trim(),
                description: description || "",
                tags: Array.isArray(tags) ? tags : [],
            },
            { new: true, runValidators: true },
        )

        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found for this user." })
        }

        res.status(200).json({ vlog })
    } catch (e) {
        console.log("Vlog edit failed:", e.message)
        res.status(500).json({ message: "Could not edit the vlog." })
    }
})

app.delete("/vlog-delete/:vlogId", async (req, res) => {
    try {
        const vlog = await vlogModel.findOneAndDelete({
            _id: req.params.vlogId,
            userId: req.body.userId,
        })

        if (!vlog) {
            return res.status(404).json({ message: "Vlog not found for this user." })
        }

        if (vlog.videoUrl) {
            const fileName = basename(vlog.videoUrl)
            await unlink(join(uploadsFolder, fileName)).catch((e) => {
                if (e.code !== "ENOENT") {
                    console.log("Could not delete video file:", e.message)
                }
            })
        }

        res.status(200).json({ message: "Vlog deleted." })
    } catch (e) {
        console.log("Vlog delete failed:", e.message)
        res.status(500).json({ message: "Could not delete the vlog." })
    }
})

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`)
})
