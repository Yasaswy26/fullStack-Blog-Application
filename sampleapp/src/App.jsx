import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [blogs, setBlogs] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: "",
  });

  // FETCH BLOGS
  const fetchBlogs = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/blogs"
      );

      setBlogs(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // CREATE + UPDATE BLOG
  const createBlog = async () => {

    if (
      !formData.title ||
      !formData.content ||
      !formData.author
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      if (editId) {

        await axios.put(
          `http://localhost:5000/blogs/${editId}`,
          formData
        );

        setEditId(null);

      } else {

        await axios.post(
          "http://localhost:5000/blogs",
          formData
        );

      }

      setFormData({
        title: "",
        content: "",
        author: "",
      });

      fetchBlogs();

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE BLOG
  const deleteBlog = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/blogs/${id}`
      );

      fetchBlogs();

    } catch (error) {
      console.log(error);
    }
  };

  // EDIT BLOG
  const editBlog = (blog) => {

    setFormData({
      title: blog.title,
      content: blog.content,
      author: blog.author,
    });

    setEditId(blog._id);

  };
  <p className="date">
  {new Date(blog.createdAt).toLocaleDateString()}
  </p>

  return (

    <div className="container">

      <h1>InkFlow Blog</h1>

      <div className="form">

        <input
          type="text"
          placeholder="Enter title"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />

        <textarea
          placeholder="Enter content"
          name="content"
          value={formData.content}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Enter author"
          name="author"
          value={formData.author}
          onChange={handleChange}
        />

        <button onClick={createBlog}>
          {editId ? "Update Blog" : "Create Blog"}
        </button>

      </div>

      <div className="blogs">

        {
          blogs.map((blog) => (

            <div className="card" key={blog._id}>

              <h2>{blog.title}</h2>

              <p>{blog.content}</p>

              <h4>✍️ {blog.author}</h4>

              <div className="btnGroup">

                <button
                  className="editBtn"
                  onClick={() => editBlog(blog)}
                >
                  Edit
                </button>

                <button
                  className="deleteBtn"
                  onClick={() => deleteBlog(blog._id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default App;