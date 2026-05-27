const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/blogDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Schema
const blogSchema = new mongoose.Schema({

    title: String,
    content: String,
    author: String,
    createdAt: {
      type: Date,
      default: Date.now,
    },

  });
// Model
const Blog = mongoose.model("Blog", blogSchema);


// GET ALL BLOGS
app.get("/blogs", async (req, res) => {

  const blogs = await Blog.find();

  res.json(blogs);

});


// CREATE BLOG
app.post("/blogs", async (req, res) => {

  const newBlog = new Blog(req.body);

  await newBlog.save();

  res.json(newBlog);

});


// DELETE BLOG
app.delete("/blogs/:id", async (req, res) => {

  await Blog.findByIdAndDelete(req.params.id);

  res.json({
    message: "Blog Deleted",
  });

});


// UPDATE BLOG
app.put("/blogs/:id", async (req, res) => {

  const updatedBlog = await Blog.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedBlog);

});


// GET SINGLE BLOG
app.get("/blogs/:id", async (req, res) => {

  const blog = await Blog.findById(req.params.id);

  res.json(blog);

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});