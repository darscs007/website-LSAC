import express from "express";
import mongoose from "mongoose";

const app = express();
const PORT = 6969;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://<db_username>:AIat0xBwTJqRB7yL@cluster0.vc3ava2.mongodb.net/");

app.post("/user post", {req, res} => {
  res.send("Hello World");
});

const userSchema = new mongoose.Schema({
  name: String,
  password: String,
});

const userModel = new mongoose.model('users', userSchema);

app.listen(PORT, () => {
    userModel.create({
        name: req.body.name,
        password: req.body.password
    });

    res.status().send()
});