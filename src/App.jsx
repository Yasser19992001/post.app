
import { useEffect, useState } from "react"


const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [postId, setPostId] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setPosts(data.slice(0, 10));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postData = {
      title,
      body,
      userId: 1,
    };

    if (postId) {
      // UPDATE POST (PUT)
      const res = await fetch(`${API_URL}/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const updatedPost = await res.json();

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === postId ? { ...post, ...updatedPost } : post
        )
      );
    } else {
      // ADD POST (POST)
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      const newPost = await res.json();

      setPosts((prevPosts) => [
        { ...newPost, id: Date.now() },
        ...prevPosts,
      ]);
    }

    setTitle("");
    setBody("");
    setPostId(null);
  };

  const handleEdit = (post) => {
    setPostId(post.id);
    setTitle(post.title);
    setBody(post.body);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>React Posts App</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={styles.input}
        />

        <textarea
          rows={4}
          placeholder="Post body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>Save Post</button>
      </form>

      <div style={styles.posts}>
        {posts.map((post) => (
          <div key={post.id} style={styles.card}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={() => handleEdit(post)} style={styles.editButton}>Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial",
  },
  form: {
    background: "#fff",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    marginBottom: "10px",
    padding: "8px",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
  },
  posts: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "16px",
  },
  card: {
    background: "#bdb9b9ff",
    padding: "15px",
    borderRadius: "8px",
  },
  editButton: {
    marginTop: "10px",
    padding: "6px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
  },
};



export default App;
