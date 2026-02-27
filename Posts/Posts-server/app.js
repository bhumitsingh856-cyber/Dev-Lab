import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import model from "./models/user.js";
import mongoose from "mongoose";
import post from "./models/post.js";
import multer from "./config/multer.js";
import path from "path";
import { fileURLToPath } from "url";
import { read } from "fs";
const app = express();
 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.json()); 
app.use(
  cors({
    origin: "http://localhost:5173", // or your frontend URL
    credentials: true,
  })
);
app.use(cookieParser());
const isloggedin = (req, res, next) => {
  const token = req.cookies.token;
  if (!req.cookies.token) {
    // checks undefined, null, empty
    return res.json({ success: false });
  }
  try {
    const decoded = jwt.verify(token, "key"); // verify with same secret
    req.user = decoded; // attach payload to request
    next();
  } catch (err) {
    return res.json({ success: false, message: "Invalid token" });
  }
};
app.post("/upload", isloggedin, multer.single("file"), async (req, res) => {
  const user = await model.findOne({ username: req.user.username });
  user.profilepic = `http://localhost:3000/uploads/${req.file.filename}`;
  await user.save();
  res.json({ success: true, url: user.profilepic });

});
app.get("/profilepic", isloggedin,async (req, res) => {
  const user = await model.findOne({ username: req.user.username  });
  res.json({ success: true, url: user.profilepic}) 
} ); 

app.post("/signup", async (req, res) => {
  const { name, username, password, age, email } = req.body;
  let exist = await model.findOne({ email });
  if (exist) return res.json({ error: "User already exists" });

  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      let user = await model.create({
        username: username,
        name: name,
        password: hash,
        age: age,
        email: email,
      });
      let token = jwt.sign({ username: user.username }, "key");
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
        path: "/",
      });

      res.send("Account created");
    });
  });
});
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await model.findOne({ username });
  if (user) {
    bcrypt.compare(password, user.password, (err, result) => {
      if (result) {
        let token = jwt.sign({ username }, "key");
        res.cookie("token", token, {
          httpOnly: true,
          secure: false,
          sameSite: "Lax",
          path: "/",
        });
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    });
  }
});
app.get("/logout", (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    secure: false,
    sameSite: "Lax",
    path: "/",
    expires: new Date(0),
  });
  res.send("Loggedout");
});

app.get("/valid", isloggedin, (req, res) => {
  res.json({ success: true, username: req.user.username });
});
app.post("/posts", isloggedin, async (req, res) => {
  const { user, content } = req.body;
  const use = await model.findOne({ username: user });
  let newpost = await post.create({
    user: use._id,
    content: content,
  });
  use.posts.push(newpost._id);
  await use.save();
  const alp = await post.find().populate("user", "username");
  res.json(alp);
});
app.get("/posts", async (req, res) => {
  const alp = await post.find().populate("user", "username profilepic");
  res.json(alp);
});
app.post("/like/:id", isloggedin, async (req, res) => {
  const { id } = req.params;
  const user = req.user.username;
  const userid = await model.findOne({ username: user });
  const likepost = await post.findById(id);
  let liked = false;
  if (!likepost.likes.includes(userid._id)) {
    likepost.likes.push(userid._id);
    await likepost.save();
    liked = true;
  } else {
    likepost.likes.pull(userid._id);
    await likepost.save();
    liked = false;
  }

  res.json({ liked: liked, likes: likepost.likes.length });
});
app.put("/edit/:id", isloggedin, async (req, res) => {
  const id = req.params.id;
  const postcontent = req.body.content;
  const editpost = await post.findByIdAndUpdate(id, { content: postcontent });
  res.json({ success: true });
});
app.delete("/delete/:id", isloggedin, async (req, res) => {
  const id = req.params.id;
  await post.findByIdAndDelete(id);
  const arr= await model.findOne({ username: req.user.username });
  res.json({ success: true });
});
app.listen(3000);
